/** Vercel serverless function: GET /api/health */

import { PERSONAL_INFO } from '../src/data/portfolioData';

export default function handler(_req: any, res: any) {
  res.status(200).json({
    status: 'ok',
    developer: PERSONAL_INFO.name,
    location: PERSONAL_INFO.location,
    timezone: PERSONAL_INFO.locationTimezone,
    localTime: new Date().toLocaleTimeString('en-US', { timeZone: PERSONAL_INFO.locationTimezone }),
    availability: PERSONAL_INFO.status,
    timestamp: new Date().toISOString(),
  });
}
