import { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import BioPreview from '@/components/bio/BioPreview';

export default function BioPublic() {
  const [page, setPage] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  // Extract username from URL path /bio/:username
  const pathParts = window.location.pathname.split('/');
  const username = pathParts[pathParts.length - 1];

  useEffect(() => {
    if (!username) { setNotFound(true); setLoading(false); return; }
    base44.entities.BioPage.filter({ username }).then(data => {
      if (data[0] && data[0].is_published) {
        setPage(data[0]);
        // Increment views
        base44.entities.BioPage.update(data[0].id, { views: (data[0].views || 0) + 1 });
      } else {
        setNotFound(true);
      }
      setLoading(false);
    });
  }, [username]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-950">
        <div className="w-8 h-8 border-2 border-white/20 border-t-white rounded-full animate-spin" />
      </div>
    );
  }

  if (notFound) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-950 text-white gap-3">
        <div className="text-5xl mb-2">🔍</div>
        <p className="text-xl font-bold">הדף לא נמצא</p>
        <p className="text-white/50 text-sm">הדף אינו קיים או שעדיין לא פורסם</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col" style={{ background: page?.design?.bgGradient || page?.design?.bgColor || '#0f172a' }}>
      <BioPreview page={page} isPublic={true} />
    </div>
  );
}