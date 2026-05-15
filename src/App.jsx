import { Toaster } from "@/components/ui/toaster"
import { QueryClientProvider } from '@tanstack/react-query'
import { queryClientInstance } from '@/lib/query-client'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import PageNotFound from './lib/PageNotFound';
import { AuthProvider, useAuth } from '@/lib/AuthContext';
import UserNotRegisteredError from '@/components/UserNotRegisteredError';
import AppLayout from '@/components/layout/AppLayout';

// Pages
import Dashboard from '@/pages/Dashboard';
import Leads from '@/pages/Leads.jsx';
import Tasks from '@/pages/Tasks';
import ContentPlanner from '@/pages/ContentPlanner';
import LandingPages from '@/pages/LandingPages';
import Campaigns from '@/pages/Campaigns';
import Reports from '@/pages/Reports';
import Automation from '@/pages/Automation';
import Settings from '@/pages/Settings';
import LandingPagePreview from '@/pages/LandingPagePreview';
import Websites from '@/pages/Websites';
import WebsiteBuilder from '@/pages/WebsiteBuilder';
import WebsitePreview from '@/pages/WebsitePreview';
import BlogPostPreview from '@/pages/BlogPostPreview';
import AdminDashboard from '@/pages/AdminDashboard';
import Courses from '@/pages/Courses';
import Store from '@/pages/Store';
import EmailCampaigns from '@/pages/EmailCampaigns';
import BioPages from '@/pages/BioPages';
import BioBuilder from '@/pages/BioBuilder';
import BioPublic from '@/pages/BioPublic';
import CourseRegistrationPreview from '@/pages/CourseRegistrationPreview';
import PlatformLanding from '@/pages/PlatformLanding';
import MailingLists from '@/pages/MailingLists';
import PrivacyPolicy from '@/pages/PrivacyPolicy';
import PricingManager from '@/pages/PricingManager';
import FeatureManager from '@/pages/FeatureManager';

const PublicRoutes = () => (
  <Routes>
    <Route path="/" element={<PlatformLanding />} />
    <Route path="/welcome" element={<PlatformLanding />} />
    <Route path="/bio/:username" element={<BioPublic />} />
    <Route path="/privacy-policy" element={<PrivacyPolicy />} />
    <Route path="/landing-page-preview" element={<LandingPagePreview />} />
    <Route path="/website-preview" element={<WebsitePreview />} />
    <Route path="/blog-post-preview" element={<BlogPostPreview />} />
    <Route path="/course-registration-preview" element={<CourseRegistrationPreview />} />
    <Route path="*" element={<PlatformLanding />} />
  </Routes>
);

const AuthenticatedApp = () => {
  const { isLoadingAuth, isLoadingPublicSettings, authError, isAuthenticated } = useAuth();

  if (isLoadingPublicSettings || isLoadingAuth) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-background">
        <div className="text-center">
          <div className="w-10 h-10 border-4 border-primary/20 border-t-primary rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-muted-foreground text-sm font-medium">טוען...</p>
        </div>
      </div>
    );
  }

  if (authError?.type === 'user_not_registered') {
    return <UserNotRegisteredError />;
  }

  // If not authenticated — show landing page (no auto-redirect to login)
  if (!isAuthenticated || authError?.type === 'auth_required') {
    return <PublicRoutes />;
  }

  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/leads" element={<Leads />} />
        <Route path="/tasks" element={<Tasks />} />
        <Route path="/content" element={<ContentPlanner />} />
        <Route path="/landing-pages" element={<LandingPages />} />
        <Route path="/websites" element={<Websites />} />
        <Route path="/campaigns" element={<Campaigns />} />
        <Route path="/reports" element={<Reports />} />
        <Route path="/automation" element={<Automation />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/pricing-manager" element={<PricingManager />} />
        <Route path="/feature-manager" element={<FeatureManager />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/store" element={<Store />} />
        <Route path="/email-campaigns" element={<EmailCampaigns />} />
        <Route path="/mailing-lists" element={<MailingLists />} />
        <Route path="/bio-pages" element={<BioPages />} />
      </Route>
      <Route path="/bio-builder" element={<BioBuilder />} />
      <Route path="/bio/:username" element={<BioPublic />} />
      <Route path="/privacy-policy" element={<PrivacyPolicy />} />
      <Route path="/landing-page-preview" element={<LandingPagePreview />} />
      <Route path="/website-builder" element={<WebsiteBuilder />} />
      <Route path="/website-preview" element={<WebsitePreview />} />
      <Route path="/blog-post-preview" element={<BlogPostPreview />} />
      <Route path="/course-registration-preview" element={<CourseRegistrationPreview />} />
      <Route path="/welcome" element={<PlatformLanding />} />
      <Route path="*" element={<PageNotFound />} />
    </Routes>
  );
};

function App() {
  return (
    <AuthProvider>
      <QueryClientProvider client={queryClientInstance}>
        <Router>
          <AuthenticatedApp />
        </Router>
        <Toaster />
      </QueryClientProvider>
    </AuthProvider>
  );
}

export default App;