// lib/saml.ts
import passport from 'passport';
import { Strategy as SamlStrategy, Profile } from '@node-saml/passport-saml';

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

  console.log('[SAML] raw env SAML_CERT length =', (process.env.SAML_CERT || '').length);

  if (!SAML_ENTRY_POINT || !SAML_ISSUER || !SAML_CALLBACK_URL || !SAML_CERT) {
    console.error('[SAML] Missing required env vars', {
      hasEntryPoint: !!SAML_ENTRY_POINT,
      hasIssuer: !!SAML_ISSUER,
      hasCallbackUrl: !!SAML_CALLBACK_URL,
      hasCert: !!SAML_CERT,
    });

    throw new Error('Missing SAML env vars (ENTRY_POINT / ISSUER / CALLBACK_URL / CERT)');
  }

  const entryPoint = SAML_ENTRY_POINT as string;
  const issuer = SAML_ISSUER as string;
  const callbackUrl = SAML_CALLBACK_URL as string;

  // ───────── Normalize IdP certificate ─────────
  // 1) Remove CR and trim
  let idpCertRaw = (SAML_CERT as string).replace(/\r/g, '').trim();

  // 2) If PEM headers are present, strip them and all whitespace -> pure base64
  if (idpCertRaw.includes('BEGIN CERTIFICATE')) {
    idpCertRaw = idpCertRaw
      .replace(/-----BEGIN CERTIFICATE-----/g, '')
      .replace(/-----END CERTIFICATE-----/g, '')
      .replace(/\s+/g, '');
  }

  const idpCert = idpCertRaw;

  console.log('[SAML] Using IdP cert from env (base64 only)');
  console.log('       length       =', idpCert.length);
  console.log('       starts with  =', idpCert.slice(0, 30));
  console.log('       ends with    =', idpCert.slice(-30));

  const signonVerify = (profile: Profile | null, done: VerifiedCallback) => {
    if (!profile) {
      return done(new Error('Empty SAML profile received from IdP'));
    }

    console.log('🔐 Full SAML Profile from Azure AD:');
    console.dir(profile, { depth: null });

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

  const logoutVerify = (profile: Profile | null, done: VerifiedCallback) => {
    console.log('🔓 SAML logout profile:', profile);
    return done(null, true as any);
  };

  const rawCert = (SAML_CERT as string).replace(/\r/g, '').trim();

  console.log('[SAML] Using IdP cert (PEM) length =', rawCert.length);
  console.log('[SAML] PEM starts with:', rawCert.slice(0, 40));
  console.log('[SAML] PEM ends with:', rawCert.slice(-40));

  const samlStrategy = new SamlStrategy(
    {
      entryPoint,
      issuer,
      callbackUrl,

      idpCert: rawCert,
      cert: rawCert,

      audience: issuer,
      identifierFormat: null,
      disableRequestedAuthnContext: true,
      validateInResponseTo: 'never',
      wantAssertionsSigned: true,
      wantAuthnResponseSigned: false,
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
