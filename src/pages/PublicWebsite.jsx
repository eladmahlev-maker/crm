import { useState, useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import { base44 } from '@/api/base44Client';

/**
 * האתר הראשי של העסק - מוצג ב-mydomain.com/
 * עדיפות: 1) אתר מפורסם של הלקוח 2) אתר טיוטה של הלקוח 3) דף הנחיתה של הפלטפורמה (רק אם אין שום אתר).
 */
export default function PublicWebsite() {
  const [target, setTarget] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      // Try published first
      const published = await base44.entities.Website.filter({ is_published: true }, '-created_date', 1);
      if (published?.[0]) {
        setTarget(`/website-preview?id=${published[0].id}`);
        setLoading(false);
        return;
      }
      // Then any website (even draft)
      const any = await base44.entities.Website.list('-created_date', 1);
      if (any?.[0]) {
        setTarget(`/website-preview?id=${any[0].id}`);
        setLoading(false);
        return;
      }
      // No website yet → send to admin login so the client can build one
      setTarget('/admin');
      setLoading(false);
    })();
  }, []);

  if (loading) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#050818' }}>
        <div style={{ width: 40, height: 40, border: '3px solid rgba(99,102,241,0.2)', borderTopColor: '#6366f1', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
        <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
      </div>
    );
  }

  return <Navigate to={target} replace />;
}