import { useState, useEffect } from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { base44 } from '@/api/base44Client';

/**
 * דף נחיתה ציבורי לפי slug.
 * URL: mydomain.com/:slug
 * מציג דף נחיתה שפורסם, בהתבסס על השדה slug או name.
 */
export default function PublicLandingPage() {
  const { slug } = useParams();
  const [pageId, setPageId] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const findPage = async () => {
      // Try to find by explicit slug first
      let pages = await base44.entities.LandingPage.filter({ slug, is_published: true }, '-created_date', 1);
      // Fallback: find by name match (case insensitive normalized)
      if (!pages || pages.length === 0) {
        const all = await base44.entities.LandingPage.filter({ is_published: true }, '-created_date', 100);
        const norm = (s) => (s || '').toString().trim().toLowerCase().replace(/\s+/g, '-');
        pages = all.filter(p => norm(p.slug) === norm(slug) || norm(p.name) === norm(slug));
      }
      setPageId(pages[0]?.id || 'not-found');
      setLoading(false);
    };
    findPage();
  }, [slug]);

  if (loading) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#050818' }}>
        <div style={{ width: 40, height: 40, border: '3px solid rgba(99,102,241,0.2)', borderTopColor: '#6366f1', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
        <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
      </div>
    );
  }

  if (pageId === 'not-found') {
    return (
      <div style={{ minHeight: '100vh', background: '#050818', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: '1rem' }} dir="rtl">
        <div style={{ fontSize: '3.5rem' }}>🌐</div>
        <p style={{ fontSize: '1.25rem', fontWeight: 700 }}>דף לא נמצא</p>
      </div>
    );
  }

  // Redirect to the existing preview page which renders the landing
  return <Navigate to={`/landing-page-preview?id=${pageId}`} replace />;
}