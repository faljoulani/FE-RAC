/* eslint-disable @typescript-eslint/no-explicit-any */
// pages/api/saml/acs.ts
import type { NextApiRequest, NextApiResponse } from 'next';
import { initSaml } from '../../../lib/saml';
import { serialize } from 'cookie';
import * as querystring from 'querystring';

const passport = initSaml();

export const config = {
  api: {
    bodyParser: false, // Important: we parse ourselves (x-www-form-urlencoded)
  },
};

async function parseRawBody(req: NextApiRequest): Promise<any> {
  return new Promise((resolve, reject) => {
    let data = '';
    req.on('data', (chunk) => {
      data += chunk;
    });
    req.on('end', () => {
      const parsed = querystring.parse(data);
      resolve(parsed);
    });
    req.on('error', (err) => reject(err));
  });
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  // Parse Azure SAML POST body
  (req as any).body = await parseRawBody(req);

  passport.authenticate(
    'saml',
    { failureRedirect: '/', failureFlash: false }, // if SAML fails before callback
    (err: any, user: any) => {
      if (err || !user) {
        console.error('SAML auth error:', err);
        // NOT authenticated → go to home
        return res.redirect('/');
      }

      // 🔍 Log the user data from SAML
      console.log('SAML authenticated user:', user);
      console.log('SAML authenticated email:', user.email);
      console.log('SAML authenticated name:', user.name);

      // ✅ Authenticated – create session cookie
      const payload = {
        email: user.email,
        name: user.name,
      };

      console.log('Session payload:', payload);

      const token = Buffer.from(JSON.stringify(payload)).toString('base64');

      const cookie = serialize('auth_token', token, {
        httpOnly: true,
        secure: false, // set true only in prod + HTTPS
        path: '/',
        sameSite: 'lax',
        maxAge: 60 * 60 * 8,
      });

      res.setHeader('Set-Cookie', cookie);

      // ✅ Authenticated → redirect to a page that reads the cookie and shows user data
      return res.redirect('/me');
    }
  )(req, res);
}
