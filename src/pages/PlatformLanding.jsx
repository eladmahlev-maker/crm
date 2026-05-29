import { base44 } from '@/api/base44Client';
import LandingHero from '@/components/platform-landing/LandingHero';
import LandingLogos from '@/components/platform-landing/LandingLogos';
import LandingFeatures from '@/components/platform-landing/LandingFeatures';
import LandingStats from '@/components/platform-landing/LandingStats';
import LandingTestimonials from '@/components/platform-landing/LandingTestimonials';
import LandingPricing from '@/components/platform-landing/LandingPricing';
import LandingFAQ from '@/components/platform-landing/LandingFAQ';
import LandingCTA from '@/components/platform-landing/LandingCTA';
import LandingFooter from '@/components/platform-landing/LandingFooter';
import LandingNav from '@/components/platform-landing/LandingNav';

export default function PlatformLanding() {
  const handleLogin = () => {
    // CTA פונה ליצירת קשר/הזמנת המערכת — לא להתחברות
    window.location.href = '#contact';
  };

  return (
    <div dir="rtl" style={{ fontFamily: "'Heebo', sans-serif", background: '#030712', color: '#fff', minHeight: '100vh', overflowX: 'hidden' }}>
      <style>{`
        @keyframes pl-float { 0%,100%{transform:translate(0,0) scale(1)} 50%{transform:translate(25px,-35px) scale(1.08)} }
        @keyframes pl-pulse { 0%,100%{opacity:.3} 50%{opacity:.6} }
        @keyframes pl-fade-up { from{opacity:0;transform:translateY(24px)} to{opacity:1;transform:translateY(0)} }
        @keyframes pl-shimmer { 0%{background-position:-200% 0} 100%{background-position:200% 0} }
        @keyframes pl-glow { 0%,100%{box-shadow:0 0 30px rgba(99,102,241,.4)} 50%{box-shadow:0 0 60px rgba(99,102,241,.7)} }
        @keyframes pl-spin-slow { to{transform:rotate(360deg)} }
        @keyframes pl-bounce { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-6px)} }
        html { scroll-behavior: smooth; }
        ::selection { background: rgba(99,102,241,0.35); }
      `}</style>

      <LandingNav onLogin={handleLogin} />
      <LandingHero onLogin={handleLogin} />
      <LandingLogos />
      <LandingStats />
      <LandingFeatures />
      <LandingTestimonials />
      <LandingPricing onLogin={handleLogin} />
      <LandingFAQ />
      <LandingCTA onLogin={handleLogin} />
      <LandingFooter />
    </div>
  );
}