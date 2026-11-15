import React from 'react';
import { PrivacyPolicyPage } from './pages/PrivacyPolicy';
import { TermsOfUsePage } from './pages/TermsOfUse';

export const App: React.FC = () => {
  if (window.location.pathname.replace(/\/$/, '') === '/terms') {
    return <TermsOfUsePage />;
  }

  return <PrivacyPolicyPage />;
};

export default App;
