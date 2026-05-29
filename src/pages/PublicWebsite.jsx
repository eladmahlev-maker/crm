import { useState, useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import { base44 } from '@/api/base44Client';

/**
 * האתר הראשי של העסק - מוצג ב-mydomain.com/
 * מציג את האתר הראשון שפורסם, או נופל בחזרה לדף הנחיתה של הפלטפורמה.
 */
export default function PublicWebsite() {
  const [websiteId, setWebsiteId] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    base44.entities.Website.filter({ is_published: true }, '-created_date', 1).then(sites => {
      if (sites && sites[0]) setWebsiteId(sites[0].id);
      else setWebsiteId('none');
      setLoading(false);
    });
  }, []);

  if (loading) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#050818' }}>
        <div style={{ width: 40, height: 40, border: '3px solid rgba(99,102,241,0.2)', borderTopColor: '#6366f1', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
        <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
      </div>
    );
  }

  // No published website → fall back to platform landing
  if (websiteId === 'none') {
    return <Navigate to="/go360" replace />;
  }

  return <Navigate to={`/website-preview?id=${websiteId}`} replace />;
}