/**
 * Source for the /api/chat serverless function.
 *
 * NOT deployed directly — `npm run build:api` bundles this into `api/chat.js`
 * as a self-contained ESM module. See api/_src/health.ts for why.
 *
 * The Gemini API key is read ONLY from process.env on the server and is never
 * sent to, or referenced by, the browser bundle.
 */

import { GoogleGenAI } from '@google/genai';
import { buildSystemInstruction, fallbackResponse } from '../../src/data/assistantContext';

/** Set GEMINI_MODEL in Vercel env vars to pin a different model. */
const MODEL = process.env.GEMINI_MODEL || 'gemini-2.5-flash';

/** Guards against someone scripting the endpoint to burn the API quota. */
const MAX_MESSAGE_LENGTH = 1000;

export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  // Vercel parses JSON bodies automatically, but guard against a raw string.
  const body = typeof req.body === 'string' ? safeParse(req.body) : req.body;
  const message = body?.message;

  if (!message || typeof message !== 'string' || !message.trim()) {
    res.status(400).json({ error: 'Message is required' });
    return;
  }

  if (message.length > MAX_MESSAGE_LENGTH) {
    res.status(413).json({ error: `Message must be under ${MAX_MESSAGE_LENGTH} characters` });
    return;
  }

  const apiKey = process.env.GEMINI_API_KEY;

  // No key configured: answer from real portfolio data rather than failing.
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    res.status(200).json({ reply: fallbackResponse(message), mode: 'local' });
    return;
  }

  try {
    const ai = new GoogleGenAI({ apiKey });

    const response = await ai.models.generateContent({
      model: MODEL,
      contents: [{ role: 'user', parts: [{ text: message }] }],
      config: {
        systemInstruction: buildSystemInstruction(),
        maxOutputTokens: 500,
        temperature: 0.4,
      },
    });

    res.status(200).json({ reply: response.text || fallbackResponse(message), mode: 'gemini' });
  } catch (err: any) {
    console.error('Gemini API error:', err?.message || err);
    res.status(200).json({ reply: fallbackResponse(message), mode: 'fallback' });
  }
}

function safeParse(raw: string) {
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}
