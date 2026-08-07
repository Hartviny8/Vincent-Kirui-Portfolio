/**
 * Source for the /api/health serverless function.
 *
 * This file is NOT deployed directly. `npm run build:api` bundles it with
 * esbuild into `api/health.js` as a self-contained ESM module.
 *
 * Why: Vercel transpiles `api/*.ts` without bundling. Because package.json sets
 * `"type": "module"`, the emitted .js is ESM, and Node's ESM resolver does no
 * extension guessing — so an extensionless import like `../src/data/portfolioData`
 * throws ERR_MODULE_NOT_FOUND at runtime. Bundling inlines that dependency, so
 * the deployed function has no cross-directory imports to resolve.
 *
 * `api/_src/` is underscore-prefixed, so Vercel does not treat it as a route.
 */

import { PERSONAL_INFO } from '../../src/data/portfolioData';

export default function handler(_req: any, res: any) {
  res.status(200).json({
    status: 'ok',
    developer: PERSONAL_INFO.name,
    location: PERSONAL_INFO.location,
    timezone: PERSONAL_INFO.locationTimezone,
    localTime: new Date().toLocaleTimeString('en-US', { timeZone: PERSONAL_INFO.locationTimezone }),
    availability: PERSONAL_INFO.status,
    attachment: PERSONAL_INFO.attachment,
    timestamp: new Date().toISOString(),
  });
}
