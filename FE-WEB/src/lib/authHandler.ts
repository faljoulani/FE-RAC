// lib/authHandler.ts
import type { NextApiRequest, NextApiResponse, NextApiHandler } from 'next';
import cookieSession from 'cookie-session';
import passport from 'passport';
import bodyParser from 'body-parser';
import { initSaml } from './saml';

export type ApiReq = NextApiRequest & {
  user?: any;
  session?: any;
};

export type ApiRes = NextApiResponse;

// Helper to run Express-style middleware in Next API routes
function runMiddleware(
  req: ApiReq,
  res: ApiRes,
  fn: (req: any, res: any, next: (err?: any) => void) => void
) {
  return new Promise<void>((resolve, reject) => {
    fn(req, res, (result: any) => {
      if (result instanceof Error) {
        return reject(result);
      }
      return resolve();
    });
  });
}

// Apply all SAML-related middlewares (body parser, session, passport)
async function applySamlMiddlewares(req: ApiReq, res: ApiRes) {
  // Ensure SAML strategy is registered
  initSaml();

  // Parse Azure AD POST body (SAMLResponse field)
  await runMiddleware(req, res, bodyParser.urlencoded({ extended: false }) as any);
  await runMiddleware(req, res, bodyParser.json() as any);

  // Cookie-based session
  await runMiddleware(
    req,
    res,
    cookieSession({
      name: 'saml-session',
      keys: [process.env.SESSION_SECRET || 'dev-secret'],
      maxAge: 24 * 60 * 60 * 1000, // 1 day
      secure: process.env.NODE_ENV === 'production',
    }) as any
  );

  // Passport initialization + session
  await runMiddleware(req, res, passport.initialize() as any);
  await runMiddleware(req, res, passport.session() as any);
}

// Wrap a Next API handler with SAML middlewares
export function withSamlAuth(
  handler: (req: ApiReq, res: ApiRes) => void | Promise<void>
): NextApiHandler {
  return async (req, res) => {
    const apiReq = req as ApiReq;
    const apiRes = res as ApiRes;

    try {
      await applySamlMiddlewares(apiReq, apiRes);
      // Run the original handler, but don't return its value
      await handler(apiReq, apiRes);
    } catch (err) {
      console.error('SAML auth handler error:', err);

      if (!apiRes.headersSent) {
        const details = err instanceof Error ? err.message : String(err);

        if (process.env.NODE_ENV !== 'production') {
          apiRes.status(500).json({
            error: 'Internal server error',
            details,
          });
        } else {
          apiRes.status(500).json({ error: 'Internal server error' });
        }
      }

      // Explicitly end the function in all cases
      return;
    }
  };
}
