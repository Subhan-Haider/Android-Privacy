import { ExtensionPrivacyPolicyPage } from './pages/ExtensionPrivacyPolicy';
import { MicrosoftPrivacyPolicyPage } from './pages/MicrosoftPrivacyPolicy';
import React from 'react';
import { PrivacyPolicyPage } from './pages/PrivacyPolicy';
import { TermsOfUsePage } from './pages/TermsOfUse';
import { LandingPage } from './pages/LandingPage';
import { WebsitePrivacyPolicyPage } from './pages/WebsitePrivacyPolicy';

export const App: React.FC = () => {
  const path = window.location.pathname.replace(/\/$/, '') || '/';

  if (path === '/extension-privacy') {
    return <ExtensionPrivacyPolicyPage />;
  }

  if (path === '/microsoft-privacy') {
    return <MicrosoftPrivacyPolicyPage />;
  }

  if (path === '/terms') {
    return <TermsOfUsePage />;
  }

  if (path === '/website-privacy') {
    return <WebsitePrivacyPolicyPage />;
  }

  if (path === '/privacy') {
    return <PrivacyPolicyPage />;
  }

  return <LandingPage />;
};

export default App;
