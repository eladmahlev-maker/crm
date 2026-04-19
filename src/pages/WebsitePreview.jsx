import { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import BlockRenderer from '@/components/website-builder/BlockRenderer';

export default function WebsitePreview() {
  const params = new URLSearchParams(window.location.search);
  const websiteId = params.get('id');
  const pageId = params.get('page');

  const [website, setWebsite] = useState(null);
  const [pages, setPages] = useState([]);
  const [activePage, setActivePage] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      const [sites, pagesData] = await Promise.all([
        base44.entities.Website.filter({ id: websiteId }),
        base44.entities.Page.filter({ website_id: websiteId }, 'order', 50),
      ]);
      const site = sites[0];
      setWebsite(site);
      setPages(pagesData);
      const targetPage = pageId
        ? pagesData.find(p => p.id === pageId)
        : pagesData.find(p => p.page_type === 'home') || pagesData[0];
      setActivePage(targetPage || null);
      if (site) base44.entities.Website.update(websiteId, { views: (site.views || 0) + 1 });
      setLoading(false);
    };
    if (websiteId) load();
    else setLoading(false);
  }, [websiteId, pageId]);

  if (loading) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#050818' }}>
        <div style={{ width: 40, height: 40, border: '3px solid rgba(99,102,241,0.2)', borderTopColor: '#6366f1', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
        <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
      </div>
    );
  }

  if (!website || !activePage) {
    return <div style={{ minHeight: '100vh', background: '#050818', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>דף לא נמצא</div>;
  }

  const design = website.global_design || {};
  const leadSettings = website.lead_settings || {};
  const font = design.fontFamily || 'Heebo';
  const accent = design.accentColor || '#6366f1';
  const navPages = pages.filter(p => p.show_in_nav !== false);
  const fontUrl = `https://fonts.googleapis.com/css2?family=${font.replace(/ /g, '+')}:wght@300;400;500;600;700;800;900&display=swap`;
  const hasNavbarBlock = (activePage.blocks || []).some(b => b.type === 'navbar');
  const hasFooterBlock = (activePage.blocks || []).some(b => b.type === 'footer');
  const whatsappUrl = leadSettings.whatsapp_number
    ? `https://wa.me/${leadSettings.whatsapp_number.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(leadSettings.whatsapp_message || '')}`
    : null;

  return (
    <div dir="rtl" style={{ fontFamily: `'${font}', sans-serif`, background: design.lightBg || '#fff', minHeight: '100vh', overflowX: 'hidden', maxWidth: '100vw' }}>
      <link rel="stylesheet" href={fontUrl} />

      {/* Tracking pixels */}
      {leadSettings.facebook_pixel && (
        <script dangerouslySetInnerHTML={{ __html: `
          !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
          fbq('init', '${leadSettings.facebook_pixel}');fbq('track', 'PageView');
        ` }} />
      )}
      {leadSettings.google_analytics_id && (
        <>
          <script async src={`https://www.googletagmanager.com/gtag/js?id=${leadSettings.google_analytics_id}`} />
          <script dangerouslySetInnerHTML={{ __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${leadSettings.google_analytics_id}');` }} />
        </>
      )}
      {leadSettings.custom_head_code && (
        <div dangerouslySetInnerHTML={{ __html: leadSettings.custom_head_code }} />
      )}

      {/* Navbar — only show fallback if no navbar block exists */}
      {!hasNavbarBlock && navPages.length > 1 && (
        <nav style={{
          position: 'sticky', top: 0, zIndex: 50,
          background: 'rgba(5, 8, 24, 0.92)',
          backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)',
          borderBottom: '1px solid rgba(255,255,255,0.06)',
          padding: '0 40px',
        }}>
          <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 64 }}>
            <div style={{ fontWeight: 900, fontSize: '1.15rem', color: '#fff', letterSpacing: '-0.02em' }}>
              {website.logo_url ? <img src={website.logo_url} alt="" style={{ height: 36, objectFit: 'contain' }} /> : website.name}
            </div>
            <div style={{ display: 'flex', gap: '2rem' }}>
              {navPages.map(page => (
                <button
                  key={page.id}
                  onClick={() => setActivePage(page)}
                  style={{
                    background: 'none', border: 'none', cursor: 'pointer',
                    fontSize: '0.9rem', fontWeight: 600,
                    color: activePage?.id === page.id ? accent : 'rgba(255,255,255,0.7)',
                    transition: 'color 0.2s',
                    fontFamily: `'${font}', sans-serif`,
                  }}
                >
                  {page.title}
                </button>
              ))}
            </div>
            <a href="#lead-form" style={{ display: 'inline-block', background: `linear-gradient(135deg, ${accent}, ${accent}cc)`, color: '#fff', borderRadius: 10, padding: '0.55rem 1.5rem', fontWeight: 700, fontSize: '0.85rem', textDecoration: 'none' }}>
              צור קשר
            </a>
          </div>
        </nav>
      )}

      {/* Responsive CSS for hide_on */}
      <style>{`
        .hide-desktop { display: none !important; }
        .hide-tablet  { display: none !important; }
        .hide-mobile  { display: none !important; }
        @media (min-width: 1024px) { .hide-desktop { display: none !important; } .hide-tablet { display: block !important; } .hide-mobile { display: block !important; } }
        @media (min-width: 768px) and (max-width: 1023px) { .hide-tablet { display: none !important; } .hide-desktop { display: block !important; } .hide-mobile { display: block !important; } }
        @media (max-width: 767px) { .hide-mobile { display: none !important; } .hide-desktop { display: block !important; } .hide-tablet { display: block !important; } }
      `}</style>

      {/* Page blocks */}
      {(activePage.blocks || []).map(block => {
        const hideOn = block.hide_on || [];
        const cls = hideOn.map(d => `hide-${d}`).join(' ');
        return (
          <div key={block.id} className={cls || undefined}>
            <BlockRenderer block={block} design={design} pageId={activePage.id} />
          </div>
        );
      })}

      {(activePage.blocks || []).length === 0 && (
        <div style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#94a3b8', flexDirection: 'column', gap: '1rem' }}>
          <div style={{ fontSize: '3rem' }}>📄</div>
          <p>עמוד ריק — הוסף בלוקים בעורך</p>
        </div>
      )}

      {/* Footer — only show fallback if no footer block exists */}
      {!hasFooterBlock && (
        <footer style={{ background: '#020617', padding: '40px', textAlign: 'center', borderTop: '1px solid rgba(255,255,255,0.04)' }}>
          <p style={{ fontSize: '0.8rem', color: '#1e293b' }}>© {new Date().getFullYear()} {website.name} — כל הזכויות שמורות</p>
        </footer>
      )}

      {/* WhatsApp floating button */}
      {whatsappUrl && (
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            position: 'fixed', bottom: 24, left: 24, zIndex: 9999,
            width: 56, height: 56, borderRadius: '50%',
            background: '#25D366',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 4px 20px rgba(37,211,102,0.5)',
            textDecoration: 'none', fontSize: '1.6rem',
            transition: 'transform 0.2s',
          }}
          onMouseOver={e => e.currentTarget.style.transform = 'scale(1.1)'}
          onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'}
          title="שלח הודעה בוואטסאפ"
        >
          💬
        </a>
      )}
    </div>
  );
}