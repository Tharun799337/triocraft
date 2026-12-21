import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { RootLayout } from './layouts/RootLayout';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { DemosPage } from './pages/DemosPage';
import { RestaurantMenuDemoPage } from './pages/RestaurantMenuDemoPage';
import { HealthScorePage } from './pages/HealthScorePage';
import { QrMenuGeneratorPage } from './pages/QrMenuGeneratorPage';
import { RoiCalculatorPage } from './pages/RoiCalculatorPage';
import { ReviewBoosterPage } from './pages/ReviewBoosterPage';
import { ClinicTokenDemoPage } from './pages/ClinicTokenDemoPage';
import { PujaDonationDemoPage } from './pages/PujaDonationDemoPage';
import { FestivalPosterPage } from './pages/FestivalPosterPage';
import { ClientDashboardDemoPage } from './pages/ClientDashboardDemoPage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { ContactPage } from './pages/ContactPage';
import { BlogPage } from './pages/BlogPage';
import { BlogPostPage } from './pages/BlogPostPage';
import { PrivacyPage } from './pages/PrivacyPage';
import { TermsPage } from './pages/TermsPage';
import { RestaurantWebsitesPage } from './pages/RestaurantWebsitesPage';
import { PujaPortalsPage } from './pages/PujaPortalsPage';
import { ClinicWebsitesPage } from './pages/ClinicWebsitesPage';
import { EstimatePage } from './pages/EstimatePage';
import { NotFoundPage } from './pages/NotFoundPage';
import { AdminPage } from './pages/AdminPage';
import { LanguageProvider } from './context/LanguageContext';

export function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <Routes>
        <Route path="/admin" element={<AdminPage />} />
        <Route path="/" element={<RootLayout />}>
          <Route index element={<HomePage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="services" element={<ServicesPage />} />
          <Route path="projects" element={<ProjectsPage />} />
          <Route path="demos" element={<DemosPage />} />
          <Route path="demos/restaurant-menu" element={<RestaurantMenuDemoPage />} />
          <Route path="demos/qr-menu" element={<QrMenuGeneratorPage />} />
          <Route path="demos/roi-calculator" element={<RoiCalculatorPage />} />
          <Route path="demos/review-booster" element={<ReviewBoosterPage />} />
          <Route path="demos/clinic-token" element={<ClinicTokenDemoPage />} />
          <Route path="demos/puja-donation" element={<PujaDonationDemoPage />} />
          <Route path="demos/festival-poster" element={<FestivalPosterPage />} />
          <Route path="demos/client-dashboard" element={<ClientDashboardDemoPage />} />
          <Route path="health-score" element={<HealthScorePage />} />
          <Route path="projects/:id" element={<ProjectDetailPage />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="blog" element={<BlogPage />} />
          <Route path="blog/:slug" element={<BlogPostPage />} />
          <Route path="privacy" element={<PrivacyPage />} />
          <Route path="privacy-policy" element={<Navigate to="/privacy" replace />} />
          <Route path="terms" element={<TermsPage />} />
          <Route path="restaurant-websites" element={<RestaurantWebsitesPage />} />
          <Route path="puja-portals" element={<PujaPortalsPage />} />
          <Route path="clinic-websites" element={<ClinicWebsitesPage />} />
          <Route path="estimate" element={<EstimatePage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
      </BrowserRouter>
    </LanguageProvider>
  );
}

export default App;
