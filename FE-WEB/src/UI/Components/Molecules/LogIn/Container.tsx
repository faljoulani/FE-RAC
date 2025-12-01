'use client';

import CardModern from '../LoginCard/CardModern';

/**
 * Example usage of CardModern component
 * Demonstrates basic SSO handling and language switching
 */
export default function CardModernExample() {
  const handleSSO = () => {
    // Redirect to SSO endpoint
    window.location.href = '/api/saml/login';
  };

  const handleLanguageChange = (lang: string) => {
    console.log('Language changed to:', lang);
    // TODO: Integrate with i18n system
  };

  return (
    <div className="">
      <CardModern onSSO={handleSSO} language="En" onLanguageChange={handleLanguageChange} />
    </div>
  );
}
