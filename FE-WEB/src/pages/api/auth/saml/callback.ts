// pages/api/auth/saml/callback.ts
import type { NextApiHandler } from 'next';
import passport from 'passport';
import { withSamlAuth, ApiReq, ApiRes } from '../../../../lib/authHandler';
import type { SamlUser } from '../../../../lib/saml';

const callbackHandler: NextApiHandler = withSamlAuth((req: ApiReq, res: ApiRes) => {
  // 🔔 Log that the callback was hit + full URL
  const host = req.headers.host || '';
  const proto = (req.headers['x-forwarded-proto'] as string) || 'http';
  const fullUrl = `${proto}://${host}${req.url || ''}`;

  console.log('🎯 [SAML] Callback HIT');
  console.log('🎯 [SAML] Method:', req.method);
  console.log('🎯 [SAML] Full callback URL:', fullUrl);

  // (optional) still log raw SAMLResponse for debugging:
  const samlResponse = (req.body as any)?.SAMLResponse;
  if (samlResponse) {
    console.log('📩 [SAML] Raw SAMLResponse (base64, first 300 chars):');
    console.log(String(samlResponse).slice(0, 300));
  } else {
    console.log('⚠️ [SAML] No SAMLResponse found on req.body');
  }

  return (
    passport.authenticate('saml', (err: any, user: any) => {
      if (err) {
        console.error('❌ [SAML] Auth error:', err);
        return res.status(500).json({ error: 'SAML auth error', details: String(err) });
      }

      if (!user) {
        console.error('❌ [SAML] No user returned from SAML');
        return res.status(401).json({ error: 'No user from SAML' });
      }

      const samlUser = user as SamlUser;

      console.log('✅ [SAML] Verified user:', {
        id: samlUser.id,
        email: samlUser.email,
        name: samlUser.name,
        objectId: samlUser.objectId,
      });

      return res.status(200).json({
        message: 'SAML login OK',
        user: {
          id: samlUser.id,
          email: samlUser.email,
          name: samlUser.name,
          objectId: samlUser.objectId,
        },
      });
    }) as any
  )(req, res);
});

export default callbackHandler;

export const config = {
  api: {
    bodyParser: false,
  },
};
