// pages/api/saml/login.ts
import type { NextApiRequest, NextApiResponse } from 'next';
import { initSaml } from '../../../lib/saml';

const passport = initSaml();

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  // Start SAML login (redirect to Azure)
  passport.authenticate('saml', {
    failureRedirect: '/',
    failureFlash: false,
  })(req, res, () => {
    // passport will handle the redirect
  });
}
