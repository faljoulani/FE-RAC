// pages/api/auth/saml/login.ts
import { ApiReq, ApiRes, withSamlAuth } from 'lib/authHandler';
import type { NextApiHandler } from 'next';
import passport from 'passport';

const loginHandler: NextApiHandler = withSamlAuth((req: ApiReq, res: ApiRes) => {
  const callbackEnv = process.env.SAML_CALLBACK_URL;

  console.log('🔁 [SAML] Login started');
  console.log('🔁 [SAML] Will redirect user to Azure AD.');
  console.log('🔁 [SAML] Expected callback URL (SAML_CALLBACK_URL):', callbackEnv);

  return (
    passport.authenticate('saml', {
      failureRedirect: '/auth/error',
    }) as any
  )(req, res);
});

export default loginHandler;

export const config = {
  api: {
    bodyParser: false,
  },
};
