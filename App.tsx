
import React from 'react';
import WorkspaceNavbar from './components/WorkspaceNavbar';
import WorkspaceHero from './components/WorkspaceHero';
import PartnerLogos from './components/PartnerLogos';
import WorkspacePricing from './components/WorkspacePricing';
import WorkspaceTools from './components/WorkspaceTools';
import BusinessSolutions from './components/BusinessSolutions';
import AppEcosystem from './components/AppEcosystem';
import WorkspaceFAQ from './components/WorkspaceFAQ';
import SalesDirectBanner from './components/SalesDirectBanner';
import WorkspaceFooter from './components/WorkspaceFooter';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-white font-sans selection:bg-blue-100 selection:text-blue-900">
      <WorkspaceNavbar />
      <main>
        <WorkspaceHero />
        <PartnerLogos />
        <WorkspacePricing />
        <WorkspaceTools />
        <BusinessSolutions />
        <AppEcosystem />
        <WorkspaceFAQ />
        <SalesDirectBanner />
      </main>
      <WorkspaceFooter />
    </div>
  );
};

export default App;
