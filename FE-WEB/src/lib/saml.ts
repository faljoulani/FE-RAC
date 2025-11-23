// lib/saml.ts
import passport from 'passport';
import { Strategy as SamlStrategy, Profile } from '@node-saml/passport-saml';

// Local definition instead of importing from internal /lib/types
type VerifiedCallback = (err: any, user?: any, info?: any) => void;

let initialized = false;

export type SamlUser = {
  id: string;
  email: string;
  name: string;
  objectId?: string;
  rawProfile: Profile;
};

export function initSaml() {
  if (initialized) return passport;

  const { SAML_ENTRY_POINT, SAML_ISSUER, SAML_CALLBACK_URL, SAML_CERT } = process.env;

  if (!SAML_ENTRY_POINT || !SAML_ISSUER || !SAML_CALLBACK_URL || !SAML_CERT) {
    throw new Error('Missing SAML env vars (ENTRY_POINT / ISSUER / CALLBACK_URL / CERT)');
  }

  // Explicit string casts (we already validated that they exist)
  const entryPoint = SAML_ENTRY_POINT as string;
  const issuer = SAML_ISSUER as string;
  const callbackUrl = SAML_CALLBACK_URL as string;

  // 👇 Normalize certificate in case it's stored with '\n' in env
  const idpCertRaw = SAML_CERT as string;
  const idpCert = idpCertRaw.includes('\\n') ? idpCertRaw.replace(/\\n/g, '\n') : idpCertRaw;

  const signonVerify = (profile: Profile | null, done: VerifiedCallback) => {
    if (!profile) {
      return done(new Error('Empty SAML profile received from IdP'));
    }

    // 🔍 Log everything Azure sends (claims)
    console.log('🔐 Full SAML Profile from Azure AD:');
    console.dir(profile, { depth: null });

    // Common Azure AD claims
    const email =
      (profile['http://schemas.xmlsoap.org/ws/2005/05/identity/claims/emailaddress'] as string) ||
      (profile.nameID as string);

    const name =
      (profile['http://schemas.xmlsoap.org/ws/2005/05/identity/claims/name'] as string) ||
      (profile['displayName'] as string) ||
      email;

    const objectId =
      (profile['http://schemas.microsoft.com/identity/claims/objectidentifier'] as string) ||
      undefined;

    const user: SamlUser = {
      id: profile.nameID as string,
      email,
      name,
      objectId,
      rawProfile: profile,
    };

    console.log('✅ Mapped SamlUser object:', user);

    return done(null, user);
  };

  // Needed by current @node-saml/passport-saml types
  const logoutVerify = (profile: Profile | null, done: VerifiedCallback) => {
    console.log('🔓 SAML logout profile:', profile);
    return done(null, true as any);
  };

  // 🔧 Build the strategy separately and cast to any to avoid express type conflict
  const samlStrategy = new SamlStrategy(
    {
      entryPoint,
      issuer,
      callbackUrl,
      idpCert, // ✅ use idpCert (NOT cert)
      identifierFormat: null,
      disableRequestedAuthnContext: true,
    } as any,
    signonVerify as any,
    logoutVerify as any
  );

  (passport as any).use(samlStrategy as any);

  passport.serializeUser((user, done) => {
    done(null, user);
  });

  passport.deserializeUser((obj, done) => {
    done(null, obj as SamlUser);
  });

  initialized = true;
  return passport;
}
