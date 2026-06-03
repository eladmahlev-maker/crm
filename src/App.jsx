import { Toaster } from "@/components/ui/toaster"
import { QueryClientProvider } from '@tanstack/react-query'
import { queryClientInstance } from '@/lib/query-client'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import PageNotFound from './lib/PageNotFound';
import { AuthProvider, useAuth } from '@/lib/AuthContext';
import UserNotRegisteredError from '@/components/UserNotRegisteredError';
import AppLayout from '@/components/layout/AppLayout';

// Admin pages
import Dashboard from '@/pages/Dashboard';
import Leads from '@/pages/Leads';
import Tasks from '@/pages/Tasks';
import ContentPlanner from '@/pages/ContentPlanner';
import LandingPages from '@/pages/LandingPages';
import Campaigns from '@/pages/Campaigns';
import Reports from '@/pages/Reports';
import Automation from '@/pages/Automation';
import Settings from '@/pages/Settings';
import Websites from '@/pages/Websites';
import WebsiteBuilder from '@/pages/WebsiteBuilder';
import AdminDashboard from '@/pages/AdminDashboard';
import Courses from '@/pages/Courses';
import Store from '@/pages/Store';
import EmailCampaigns from '@/pages/EmailCampaigns';
import BioPages from '@/pages/BioPages';
import BioBuilder from '@/pages/BioBuilder';
import MailingLists from '@/pages/MailingLists';
import AdminLogin from '@/pages/AdminLogin';
import PlanSelection from '@/pages/PlanSelection';
import PlanManager from '@/pages/PlanManager';
import Forms from '@/pages/Forms';
import PublicForm from '@/pages/PublicForm';
import Onboarding from '@/pages/Onboarding';
import WireframeWizard from '@/pages/WireframeWizard';

// Public/Preview pages
import LandingPagePreview from '@/pages/LandingPagePreview';
import WebsitePreview from '@/pages/WebsitePreview';
import BlogPostPreview from '@/pages/BlogPostPreview';
import CourseRegistrationPreview from '@/pages/CourseRegistrationPreview';
import BioPublic from '@/pages/BioPublic';
import PlatformLanding from '@/pages/PlatformLanding';
import PrivacyPolicy from '@/pages/PrivacyPolicy';
import PublicWebsite from '@/pages/PublicWebsite';
import PublicLandingPage from '@/pages/PublicLandingPage';
import PublicCoursePage from '@/pages/PublicCoursePage';

const RESERVED_PATHS = new Set([
  'admin', 'dashboard', 'leads', 'tasks', 'content', 'landing-pages',
  'websites', 'campaigns', 'reports', 'automation', 'settings',
  'courses', 'store', 'email-campaigns', 'mailing-lists', 'bio-pages',
  'bio-builder', 'bio', 'website-builder', 'website-preview',
  'landing-page-preview', 'blog-post-preview', 'course-registration-preview',
  'go360', 'welcome', 'privacy-policy', 'forms', 'form', 'onboarding',
]);

// Smart slug router for /:slug - skips reserved paths
function SlugRouter() {
  const slug = window.location.pathname.replace(/^\//, '').split('/')[0];
  if (RESERVED_PATHS.has(slug)) return <PageNotFound />;
  return <PublicLandingPage />;
}

const PublicRoutes = () => (
  <Routes>
    <Route path="/" element={<PublicWebsite />} />
    <Route path="/admin" element={<AdminLogin />} />
    <Route path="/go360" element={<PlatformLanding />} />
    <Route path="/welcome" element={<PlatformLanding />} />
    <Route path="/privacy-policy" element={<PrivacyPolicy />} />
    <Route path="/bio/:username" element={<BioPublic />} />
    <Route path="/courses/:slug" element={<PublicCoursePage />} />
    <Route path="/form/:slug" element={<PublicForm />} />
    <Route path="/landing-page-preview" element={<LandingPagePreview />} />
    <Route path="/website-preview" element={<WebsitePreview />} />
    <Route path="/blog-post-preview" element={<BlogPostPreview />} />
    <Route path="/course-registration-preview" element={<CourseRegistrationPreview />} />
    <Route path="/:slug" element={<SlugRouter />} />
    <Route path="*" element={<PageNotFound />} />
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

  // Not authenticated → public routes only
  if (!isAuthenticated || authError?.type === 'auth_required') {
    return <PublicRoutes />;
  }

  // Authenticated → admin panel + public routes
  return (
    <Routes>
      {/* Admin panel */}
      <Route element={<AppLayout />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/leads" element={<Leads />} />
        <Route path="/tasks" element={<Tasks />} />
        <Route path="/content" element={<ContentPlanner />} />
        <Route path="/landing-pages" element={<LandingPages />} />
        <Route path="/websites" element={<Websites />} />
        <Route path="/campaigns" element={<Campaigns />} />
        <Route path="/reports" element={<Reports />} />
        <Route path="/automation" element={<Automation />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/admin-panel" element={<AdminDashboard />} />
        <Route path="/plan-selection" element={<PlanSelection />} />
        <Route path="/plan-manager" element={<PlanManager />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/store" element={<Store />} />
        <Route path="/email-campaigns" element={<EmailCampaigns />} />
        <Route path="/mailing-lists" element={<MailingLists />} />
        <Route path="/bio-pages" element={<BioPages />} />
        <Route path="/forms" element={<Forms />} />
      </Route>

      {/* Onboarding wizard - full-screen */}
      <Route path="/onboarding" element={<Onboarding />} />

      {/* Builder/editor full-screen */}
      <Route path="/bio-builder" element={<BioBuilder />} />
      <Route path="/website-builder" element={<WebsiteBuilder />} />
      <Route path="/wireframe-wizard" element={<WireframeWizard />} />

      {/* Public/preview pages — still accessible when logged in */}
      <Route path="/" element={<PublicWebsite />} />
      <Route path="/admin" element={<AdminLogin />} />
      <Route path="/go360" element={<PlatformLanding />} />
      <Route path="/welcome" element={<PlatformLanding />} />
      <Route path="/privacy-policy" element={<PrivacyPolicy />} />
      <Route path="/bio/:username" element={<BioPublic />} />
      <Route path="/courses/:slug" element={<PublicCoursePage />} />
      <Route path="/form/:slug" element={<PublicForm />} />
      <Route path="/landing-page-preview" element={<LandingPagePreview />} />
      <Route path="/website-preview" element={<WebsitePreview />} />
      <Route path="/blog-post-preview" element={<BlogPostPreview />} />
      <Route path="/course-registration-preview" element={<CourseRegistrationPreview />} />
      <Route path="/:slug" element={<SlugRouter />} />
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