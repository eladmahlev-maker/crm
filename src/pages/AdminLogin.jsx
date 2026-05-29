import { useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { useAuth } from '@/lib/AuthContext';
import { Navigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Zap, ShieldCheck } from 'lucide-react';

/**
 * דף התחברות למנהל המערכת.
 * URL: mydomain.com/admin
 * אם המשתמש מחובר - מפנה לדשבורד. אחרת מציג כפתור התחברות.
 */
export default function AdminLogin() {
  const { isAuthenticated, isLoadingAuth } = useAuth();

  const handleLogin = () => {
    base44.auth.redirectToLogin('/dashboard');
  };

  if (isLoadingAuth) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: '#030712' }}>
        <div className="w-10 h-10 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
      </div>
    );
  }

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <div dir="rtl" style={{ fontFamily: "'Heebo', sans-serif", minHeight: '100vh', background: 'linear-gradient(135deg, #030712 0%, #0c1222 50%, #110c24 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px' }}>
      <div style={{ position: 'absolute', top: '20%', right: '10%', width: 500, height: 500, borderRadius: '50%', background: 'radial-gradient(circle, rgba(99,102,241,0.15) 0%, transparent 70%)', filter: 'blur(60px)', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', bottom: '10%', left: '10%', width: 400, height: 400, borderRadius: '50%', background: 'radial-gradient(circle, rgba(168,85,247,0.12) 0%, transparent 70%)', filter: 'blur(60px)', pointerEvents: 'none' }} />

      <div style={{
        position: 'relative', zIndex: 1,
        background: 'rgba(255,255,255,0.04)',
        backdropFilter: 'blur(20px) saturate(180%)',
        border: '1px solid rgba(255,255,255,0.08)',
        borderRadius: 24, padding: '48px 40px',
        maxWidth: 440, width: '100%', textAlign: 'center',
        boxShadow: '0 40px 80px rgba(0,0,0,0.3)',
      }}>
        <div style={{
          width: 64, height: 64, borderRadius: 18,
          background: 'linear-gradient(135deg, #6366f1, #a855f7)',
          display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
          marginBottom: 24, boxShadow: '0 8px 32px rgba(99,102,241,0.5)',
        }}>
          <ShieldCheck size={28} color="#fff" strokeWidth={2.5} />
        </div>

        <h1 style={{ fontSize: '1.75rem', fontWeight: 900, color: '#fff', letterSpacing: '-0.02em', marginBottom: 12 }}>
          כניסת מנהל
        </h1>
        <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: '0.95rem', lineHeight: 1.6, marginBottom: 32 }}>
          התחבר כדי לנהל את האתר, דפי הנחיתה, הקורסים והלידים שלך
        </p>

        <Button
          onClick={handleLogin}
          className="w-full gap-2"
          style={{
            background: 'linear-gradient(135deg, #6366f1, #a855f7)',
            color: '#fff', padding: '14px', fontSize: '15px', fontWeight: 800,
            border: 'none', borderRadius: 14,
            boxShadow: '0 8px 32px rgba(99,102,241,0.4)',
          }}
        >
          <Zap className="w-4 h-4" />
          התחבר עכשיו
        </Button>

        <p style={{ marginTop: 24, fontSize: '0.78rem', color: 'rgba(255,255,255,0.35)' }}>
          ההתחברות מאובטחת ומוצפנת
        </p>
      </div>
    </div>
  );
}