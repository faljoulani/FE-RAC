// lib/saml.ts
import passport from 'passport';
import { Strategy as SamlStrategy, Profile } from '@node-saml/passport-saml';
import type { VerifiedCallback } from '@node-saml/passport-saml/lib/types';

let initialized = false;

// Initialize SAML strategy once
export function initSaml() {
  if (initialized) return passport;

  const signonVerify = (profile: Profile | null, done: VerifiedCallback) => {
    if (!profile) {
      return done(new Error('Empty SAML profile received from IdP'));
    }

    // Map Azure claims to our user object
    const email =
      (profile['http://schemas.xmlsoap.org/ws/2005/05/identity/claims/emailaddress'] as string) ||
      (profile.nameID as string);

    const user: Record<string, unknown> = {
      id: profile.nameID,
      email,
      name:
        (profile['http://schemas.xmlsoap.org/ws/2005/05/identity/claims/name'] as string) ||
        (profile['displayName'] as string) ||
        email,
    };

    return done(null, user);
  };

  const logoutVerify = (_profile: Profile | null, done: VerifiedCallback) => {
    // For now we just accept the logout and return success.
    return done(null, { logout: true });
  };

  passport.use(
    new SamlStrategy(
      {
        entryPoint: process.env.SAML_ENTRY_POINT!, // Azure Login URL
        issuer: process.env.SAML_ISSUER!, // Our SP Entity ID
        callbackUrl: process.env.SAML_CALLBACK_URL!, // ACS URL
        idpCert: process.env.SAML_CERT!, // Azure signing cert (IdP cert)
        identifierFormat: null,
        disableRequestedAuthnContext: true,
      },
      signonVerify,
      logoutVerify
    )
  );

  passport.serializeUser((user: any, done) => done(null, user));
  passport.deserializeUser((user: any, done) => done(null, user));

  initialized = true;
  return passport;
}
