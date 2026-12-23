import React from 'react';
import { PublicLayout } from './components/PublicLayout';
import { BadrProvider, useBadr } from './context/BadrContext';
import { AboutPage } from './pages/AboutPage';
import { AdminDashboardPage } from './pages/AdminDashboardPage';
import { AdminEditorPage } from './pages/AdminEditorPage';
import { AdminLoginPage } from './pages/AdminLoginPage';
import { AgriculturePage } from './pages/AgriculturePage';
import { BranchLocatorPage } from './pages/BranchLocatorPage';
import { BrandIdentityPage } from './pages/BrandIdentityPage';
import { BusinessesPage } from './pages/BusinessesPage';
import { CardsPage } from './pages/CardsPage';
import { CareersPage } from './pages/CareersPage';
import { ClientPortalPage } from './pages/ClientPortalPage';
import { ContactPage } from './pages/ContactPage';
import { DigitalServicesPage } from './pages/DigitalServicesPage';
import { HomePage } from './pages/HomePage';
import { IndividualsPage } from './pages/IndividualsPage';
import { NewsPage } from './pages/NewsPage';
import { PublicationsPage } from './pages/PublicationsPage';
import { SimulationsPage } from './pages/SimulationsPage';

const AppRouter: React.FC = () => {
  const { route, adminAuthenticated, editorTarget } = useBadr();

  // Admin & Client standalone banking shells (separate from public site chrome)
  if (route === 'admin-login') return <AdminLoginPage />;
  if (route === 'admin') return adminAuthenticated ? <AdminDashboardPage /> : <AdminLoginPage />;
  if (route === 'admin-editor')
    return adminAuthenticated ? (
      <AdminEditorPage key={`${editorTarget.type}-${editorTarget.id ?? 'new'}`} />
    ) : (
      <AdminLoginPage />
    );
  if (route === 'client') return <ClientPortalPage />;

  let content: React.ReactNode;
  switch (route) {
    case 'about':
      content = <AboutPage />;
      break;
    case 'individuals':
      content = <IndividualsPage />;
      break;
    case 'agriculture':
      content = <AgriculturePage />;
      break;
    case 'businesses':
      content = <BusinessesPage />;
      break;
    case 'cards':
      content = <CardsPage />;
      break;
    case 'digital':
      content = <DigitalServicesPage />;
      break;
    case 'simulations':
      content = <SimulationsPage />;
      break;
    case 'news':
      content = <NewsPage />;
      break;
    case 'publications':
      content = <PublicationsPage />;
      break;
    case 'branches':
      content = <BranchLocatorPage />;
      break;
    case 'contact':
      content = <ContactPage />;
      break;
    case 'careers':
      content = <CareersPage />;
      break;
    case 'brand':
      content = <BrandIdentityPage />;
      break;
    case 'home':
    default:
      content = <HomePage />;
      break;
  }

  return <PublicLayout>{content}</PublicLayout>;
};

export default function App() {
  return (
    <BadrProvider>
      <AppRouter />
    </BadrProvider>
  );
}
