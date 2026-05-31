import { useState, useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import { base44 } from '@/api/base44Client';
import WebsitePreview from './WebsitePreview';

/**
 * האתר הראשי של העסק - מוצג ב-mydomain.com/
 * אם יש אתר מפורסם - מציג אותו ישירות (בלי redirect ל-/website-preview).
 * אחרת - מפנה ל-/admin.
 */
export default function PublicWebsite() {
  const [websiteId, setWebsiteId] = useState(null);
  const [noWebsite, setNoWebsite] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const published = await base44.entities.Website.filter({ is_published: true }, '-created_date', 1);
      if (published?.[0]) {
        setWebsiteId(published[0].id);
      } else {
        setNoWebsite(true);
      }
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

  if (noWebsite) {
    return <Navigate to="/admin" replace />;
  }

  // Render the website inline at the root URL (no redirect, no ?id= in the URL)
  return <WebsitePreview websiteId={websiteId} />;
}