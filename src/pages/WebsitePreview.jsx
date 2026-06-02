import { useState, useEffect, useRef } from 'react';
import { base44 } from '@/api/base44Client';
import BlockRenderer from '@/components/website-builder/BlockRenderer';
import { buildTypographySpacingCss } from '@/lib/typography';

export default function WebsitePreview({ websiteId: websiteIdProp } = {}) {
  const params = new URLSearchParams(window.location.search);
  const websiteId = websiteIdProp || params.get('id');
  const pageId = params.get('page');

  const [website, setWebsite] = useState(null);
  const [pages, setPages] = useState([]);
  const [activePage, setActivePage] = useState(null);
  const [loading, setLoading] = useState(true);
  const [popup, setPopup] = useState({ visible: false, submitted: false, name: '', phone: '' });
  const popupTimerRef = useRef(null);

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

      // Popup timer
      const ls = site?.lead_settings || {};
      if (ls.popup_enabled) {
        const delay = (ls.popup_delay || 5) * 1000;
        popupTimerRef.current = setTimeout(() => setPopup(p => ({ ...p, visible: true })), delay);
      }
    };
    if (websiteId) load();
    else setLoading(false);
    return () => clearTimeout(popupTimerRef.current);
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

  const submitPopup = async (e) => {
    e.preventDefault();
    await base44.entities.Lead.create({
      name: popup.name, phone: popup.phone,
      source: 'website', status: 'new',
      notes: 'ליד מפופאפ',
    });
    setPopup(p => ({ ...p, submitted: true }));
    setTimeout(() => setPopup(p => ({ ...p, visible: false })), 2000);
  };

  const spacingCss = buildTypographySpacingCss('.wb-site-root', design.letterSpacing, design.lineHeight);

  return (
    <div dir="rtl" className="wb-site-root" style={{ fontFamily: `'${font}', sans-serif`, background: design.lightBg || '#fff', minHeight: '100vh', overflowX: 'hidden', maxWidth: '100vw' }}>
      {spacingCss && <style>{spacingCss}</style>}
      {/* Performance: preconnect */}
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link rel="stylesheet" href={fontUrl} />

      {/* SEO meta tags */}
      {activePage?.headline && <title>{activePage.headline}</title>}
      {activePage?.meta_description && <meta name="description" content={activePage.meta_description} />}
      {activePage?.keywords && <meta name="keywords" content={activePage.keywords} />}
      {activePage?.robots && <meta name="robots" content={activePage.robots} />}
      {activePage?.canonical_url && <link rel="canonical" href={activePage.canonical_url} />}
      {activePage?.og_title && <meta property="og:title" content={activePage.og_title} />}
      {activePage?.og_description && <meta property="og:description" content={activePage.og_description} />}
      {activePage?.og_image && <meta property="og:image" content={activePage.og_image} />}
      {website?.favicon_url && <link rel="icon" href={website.favicon_url} />}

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
      {/* TikTok Pixel */}
      {leadSettings.tiktok_pixel && (
        <script dangerouslySetInnerHTML={{ __html: `
          !function(w,d,t){w.TiktokAnalyticsObject=t;var ttq=w[t]=w[t]||[];ttq.methods=['page','track','identify','instances','debug','on','off','once','ready','alias','group','enableCookie','disableCookie'];ttq.setAndDefer=function(t,e){t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}};for(var i=0;i<ttq.methods.length;i++)ttq.setAndDefer(ttq,ttq.methods[i]);ttq.instance=function(t){for(var e=ttq._i[t]||[],n=0;n<ttq.methods.length;n++)ttq.setAndDefer(e,ttq.methods[n]);return e};ttq.load=function(e,n){var i='https://analytics.tiktok.com/i18n/pixel/events.js';ttq._i=ttq._i||{};ttq._i[e]=[];ttq._i[e]._u=i;ttq._t=ttq._t||{};ttq._t[e]=+new Date;ttq._o=ttq._o||{};ttq._o[e]=n||{};var o=document.createElement('script');o.type='text/javascript';o.async=!0;o.src=i+'?sdkid='+e+'&lib='+t;var a=document.getElementsByTagName('script')[0];a.parentNode.insertBefore(o,a)};ttq.load('${leadSettings.tiktok_pixel}');ttq.page();}(window,document,'ttq');
        ` }} />
      )}
      {/* Hotjar */}
      {leadSettings.hotjar_id && (
        <script dangerouslySetInnerHTML={{ __html: `
          (function(h,o,t,j,a,r){h.hj=h.hj||function(){(h.hj.q=h.hj.q||[]).push(arguments)};h._hjSettings={hjid:${leadSettings.hotjar_id},hjsv:6};a=o.getElementsByTagName('head')[0];r=o.createElement('script');r.async=1;r.src=t+h._hjSettings.hjid+j+h._hjSettings.hjsv;a.appendChild(r);})(window,document,'https://static.hotjar.com/c/hotjar-','.js?sv=');
        ` }} />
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
      {(activePage.blocks || []).map((block, idx) => {
        const hideOn = block.hide_on || [];
        const cls = hideOn.map(d => `hide-${d}`).join(' ');
        const prevBlock = (activePage.blocks || [])[idx - 1];
        const isMergedNavbar = block.type === 'navbar' && block.merge_with_hero;
        const followsMergedNavbar = prevBlock?.type === 'navbar' && prevBlock?.merge_with_hero;
        const wrapperStyle = isMergedNavbar
          ? { position: 'relative', zIndex: 30 }
          : followsMergedNavbar
            ? { paddingTop: 64, marginTop: -64, position: 'relative' }
            : undefined;
        return (
          <div key={block.id} className={cls || undefined} style={wrapperStyle}>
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

      {/* Lead Popup */}
      {popup.visible && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 9998, background: 'rgba(0,0,0,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }} onClick={() => setPopup(p => ({ ...p, visible: false }))}>
          <div style={{ background: '#fff', borderRadius: 24, padding: '2rem', maxWidth: 400, width: '100%', fontFamily: `'${font}', sans-serif`, direction: 'rtl' }} onClick={e => e.stopPropagation()}>
            {popup.submitted ? (
              <div style={{ textAlign: 'center', padding: '1rem' }}>
                <div style={{ fontSize: '2.5rem', marginBottom: '0.75rem' }}>🎉</div>
                <p style={{ fontWeight: 700, color: '#0f172a' }}>תודה! נחזור אליך בקרוב</p>
              </div>
            ) : (
              <>
                <button onClick={() => setPopup(p => ({ ...p, visible: false }))} style={{ position: 'absolute', top: 12, left: 12, background: '#f1f5f9', border: 'none', borderRadius: 8, width: 28, height: 28, cursor: 'pointer', fontSize: '1rem' }}>✕</button>
                <h3 style={{ fontWeight: 800, fontSize: '1.3rem', color: '#0f172a', marginBottom: '0.4rem' }}>{leadSettings.popup_title || 'רוצה לשמוע עוד?'}</h3>
                <p style={{ color: '#64748b', fontSize: '0.9rem', marginBottom: '1.25rem' }}>{leadSettings.popup_subtitle || 'השאר פרטים ונחזור אליך'}</p>
                <form onSubmit={submitPopup} style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  <input required value={popup.name} onChange={e => setPopup(p => ({ ...p, name: e.target.value }))} placeholder="שם מלא" style={{ height: 42, border: '1px solid #e2e8f0', borderRadius: 10, padding: '0 0.75rem', fontSize: '0.9rem', outline: 'none', fontFamily: `'${font}', sans-serif` }} />
                  <input required value={popup.phone} onChange={e => setPopup(p => ({ ...p, phone: e.target.value }))} placeholder="טלפון" type="tel" style={{ height: 42, border: '1px solid #e2e8f0', borderRadius: 10, padding: '0 0.75rem', fontSize: '0.9rem', outline: 'none', fontFamily: `'${font}', sans-serif` }} />
                  <button type="submit" style={{ background: `linear-gradient(135deg, ${accent}, ${accent}cc)`, color: '#fff', border: 'none', borderRadius: 12, padding: '0.85rem', fontWeight: 700, fontSize: '1rem', cursor: 'pointer', fontFamily: `'${font}', sans-serif` }}>
                    {leadSettings.popup_cta || 'שלח פרטים'}
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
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