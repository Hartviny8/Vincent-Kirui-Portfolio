/**
 * Local development server.
 *
 * Production runs on Vercel, where /api/chat.ts and /api/health.ts are deployed
 * as serverless functions and the Vite build is served statically. This file
 * exists so `npm run dev` gives you the same routes locally, backed by the SAME
 * assistant context module — there is no second copy of Vincent's CV anywhere.
 */

import 'dotenv/config';
import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import { buildSystemInstruction, fallbackResponse } from './src/data/assistantContext';
import { PERSONAL_INFO } from './src/data/portfolioData';

const MODEL = process.env.GEMINI_MODEL || 'gemini-2.5-flash';
const MAX_MESSAGE_LENGTH = 1000;

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 3000;

  app.use(express.json());

  app.get('/api/health', (_req, res) => {
    res.json({
      status: 'ok',
      developer: PERSONAL_INFO.name,
      location: PERSONAL_INFO.location,
      timezone: PERSONAL_INFO.locationTimezone,
      localTime: new Date().toLocaleTimeString('en-US', { timeZone: PERSONAL_INFO.locationTimezone }),
      availability: PERSONAL_INFO.status,
      timestamp: new Date().toISOString(),
    });
  });

  app.post('/api/chat', async (req, res) => {
    const { message } = req.body || {};

    if (!message || typeof message !== 'string' || !message.trim()) {
      res.status(400).json({ error: 'Message is required' });
      return;
    }

    if (message.length > MAX_MESSAGE_LENGTH) {
      res.status(413).json({ error: `Message must be under ${MAX_MESSAGE_LENGTH} characters` });
      return;
    }

    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
      res.json({ reply: fallbackResponse(message), mode: 'local' });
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

      res.json({ reply: response.text || fallbackResponse(message), mode: 'gemini' });
    } catch (err: any) {
      console.error('Gemini API error:', err?.message || err);
      res.json({ reply: fallbackResponse(message), mode: 'fallback' });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Portfolio dev server running at http://localhost:${PORT}`);
  });
}

startServer();
