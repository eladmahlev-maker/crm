import { useState, useEffect, useRef } from 'react';
import { getHoverGlowProps } from './hoverGlow.jsx';
import { injectBlockAnimations } from './blockAnimations.jsx';

function UrgencyTimer({ minutes, accent, font }) {
  const [secs, setSecs] = useState(minutes * 60);
  useEffect(() => {
    const t = setInterval(() => setSecs(s => Math.max(0, s - 1)), 1000);
    return () => clearInterval(t);
  }, []);
  const mm = String(Math.floor(secs / 60)).padStart(2, '0');
  const ss = String(secs % 60).padStart(2, '0');
  return (
    <div style={{ background: '#fff3cd', border: '1px solid #ffc107', borderRadius: 10, padding: '0.6rem 1rem', textAlign: 'center', marginBottom: '1rem', fontFamily: `'${font}', sans-serif` }}>
      <span style={{ fontSize: '0.82rem', fontWeight: 700, color: '#d97706' }}>⏱️ ההצעה תפוג בעוד: </span>
      <span style={{ fontSize: '1.1rem', fontWeight: 900, color: '#b45309', fontVariantNumeric: 'tabular-nums' }}>{mm}:{ss}</span>
    </div>
  );
}

export default function EcommerceBlock({ block, design }) {
  const accent = design?.accentColor || '#6366f1';
  const font = design?.fontFamily || 'Heebo';
  const darkText = design?.darkText || '#0f172a';
  const lightBg = design?.lightBg || '#f8fafc';

  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutStep, setCheckoutStep] = useState(null); // null | 'form' | 'upsell' | 'done'
  const [form, setForm] = useState({ name: '', phone: '', email: '' });
  const [activeCategory, setActiveCategory] = useState('all');
  const [coupon, setCoupon] = useState('');
  const [couponApplied, setCouponApplied] = useState(false);
  const [couponError, setCouponError] = useState('');
  const [bumpAdded, setBumpAdded] = useState(false);
  const [upsellAccepted, setUpsellAccepted] = useState(false);
  const [selectedVariants, setSelectedVariants] = useState({});
  const [selectedBundles, setSelectedBundles] = useState({});
  const [activeImages, setActiveImages] = useState({});
  const abandonmentTimer = useRef(null);

  const products = block.products || [];
  const currency = block.currency || '₪';
  const validCoupon = block.coupon_code || '';
  const couponDiscount = block.coupon_discount || 10;
  const glow = getHoverGlowProps(block);
  useEffect(() => { injectBlockAnimations(); }, []);
  const variant = block.variant || 'grid';
  const isDark = variant === 'premium_dark';
  const isLuxury = variant === 'premium_luxury';

  const categories = ['all', ...new Set(products.filter(p => p.category).map(p => p.category))];
  const filteredProducts = activeCategory === 'all' ? products : products.filter(p => p.category === activeCategory);

  const applyCoupon = () => {
    if (coupon.trim().toUpperCase() === validCoupon.toUpperCase()) {
      setCouponApplied(true); setCouponError('');
    } else {
      setCouponError('קוד קופון לא תקין');
    }
  };

  const getEffectivePrice = (product) => {
    const bundle = selectedBundles[product.id || product.name];
    if (bundle) return bundle;
    return null;
  };

  const addToCart = (product) => {
    const bundle = getEffectivePrice(product);
    const variantKey = product.id || product.name;
    const chosenVariants = selectedVariants[variantKey] || {};
    const entry = {
      ...product,
      id: product.id || product.name,
      qty: bundle ? bundle.qty : 1,
      effectivePrice: bundle ? bundle.price : parseFloat(product.price || 0),
      chosenVariants,
      bundleLabel: bundle ? bundle.label : null,
    };
    setCart(prev => {
      const key = entry.id + JSON.stringify(chosenVariants);
      const existing = prev.find(i => (i.id + JSON.stringify(i.chosenVariants || {})) === key);
      if (existing) return prev.map(i => (i.id + JSON.stringify(i.chosenVariants || {})) === key ? { ...i, qty: i.qty + entry.qty } : i);
      return [...prev, entry];
    });

    // Start abandonment tracking
    if (block.checkout_settings?.abandonment_tracking) {
      clearTimeout(abandonmentTimer.current);
      abandonmentTimer.current = setTimeout(async () => {
        if (form.email || form.phone) {
          try {
            const { base44: sdk } = await import('@/api/base44Client');
            await sdk.entities.CartAbandonment.create({
              session_id: Math.random().toString(36).slice(2),
              email: form.email,
              phone: form.phone,
              name: form.name,
              cart_items: cart,
              total: subtotal,
              abandoned_at: new Date().toISOString(),
              recovered: false,
              reminder_sent: false,
            });
          } catch {}
        }
      }, 30000);
    }
  };

  const removeFromCart = (key) => setCart(prev => prev.filter(i => (i.id + JSON.stringify(i.chosenVariants || {})) !== key));
  const updateQty = (key, delta) => setCart(prev => prev.map(i => (i.id + JSON.stringify(i.chosenVariants || {})) === key ? { ...i, qty: Math.max(1, i.qty + delta) } : i));

  const subtotal = cart.reduce((s, i) => s + (i.effectivePrice || parseFloat(i.price || 0)) * i.qty, 0);
  const bumpPrice = bumpAdded ? parseFloat(block.checkout_settings?.bump_price || 0) : 0;
  const discount = couponApplied ? subtotal * (couponDiscount / 100) : 0;
  const total = subtotal - discount + bumpPrice;
  const cartCount = cart.reduce((s, i) => s + i.qty, 0);
  const cs = block.checkout_settings || {};

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { base44: sdk } = await import('@/api/base44Client');
      const orderNotes = cart.map(i => {
        let note = `${i.name} x${i.qty}`;
        if (i.bundleLabel) note += ` (${i.bundleLabel})`;
        if (i.chosenVariants && Object.keys(i.chosenVariants).length > 0) {
          note += ' [' + Object.entries(i.chosenVariants).map(([k, v]) => `${k}: ${v}`).join(', ') + ']';
        }
        return note;
      }).join(', ');
      await sdk.entities.Lead.create({
        name: form.name, phone: form.phone, email: form.email,
        source: 'website', status: 'new',
        notes: `הזמנה: ${orderNotes} | סה"כ: ${currency}${total.toFixed(2)}${bumpAdded ? ` + Order Bump` : ''}`,
      });
      clearTimeout(abandonmentTimer.current);
    } catch {}

    if (cs.upsell_enabled) {
      setCheckoutStep('upsell');
    } else {
      setCheckoutStep('done');
    }
  };

  const css = `
    .eco-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 1.25rem; }
    @media (max-width: 600px) { .eco-grid { grid-template-columns: 1fr 1fr; gap: 0.75rem; } }
    .eco-cart-btn { position: fixed; bottom: 80px; left: 20px; z-index: 1000; }
    .eco-modal { position: fixed; inset: 0; z-index: 2000; background: rgba(0,0,0,0.6); display: flex; align-items: flex-end; justify-content: center; }
    @media (min-width: 640px) { .eco-modal { align-items: center; } }
    .eco-modal-inner { background: #fff; width: 100%; max-width: 520px; border-radius: 24px 24px 0 0; max-height: 90vh; overflow-y: auto; padding: 1.5rem; }
    @media (min-width: 640px) { .eco-modal-inner { border-radius: 24px; } }
    .eco-img-thumb { width: 44px; height: 44px; object-fit: cover; border-radius: 8px; cursor: pointer; border: 2px solid transparent; transition: border-color 0.15s; }
    .eco-img-thumb.active { border-color: ${accent}; }
    .eco-bundle-btn { border: 2px solid #e2e8f0; border-radius: 12px; padding: 0.75rem; cursor: pointer; transition: all 0.15s; background: #fff; text-align: right; }
    .eco-bundle-btn.selected { border-color: ${accent}; background: ${accent}08; }
    .eco-bundle-btn:hover { border-color: ${accent}80; }
  `;

  // Background depends on variant
  const sectionBg = isDark
    ? '#0a0118'
    : isLuxury
    ? `linear-gradient(180deg, ${lightBg} 0%, #fff 100%)`
    : lightBg;

  const titleColor = isDark ? '#fff' : darkText;
  const subtitleColor = isDark ? '#94a3b8' : '#64748b';

  return (
    <section style={{ background: sectionBg, padding: isDark || isLuxury ? '6rem 20px' : '4rem 20px', fontFamily: `'${font}', sans-serif`, position: 'relative', overflow: 'hidden' }}>
      <style>{css}</style>
      {isDark && <div style={{ position: 'absolute', top: '10%', left: '10%', width: 400, height: 400, borderRadius: '50%', background: `radial-gradient(circle, ${accent}33 0%, transparent 70%)`, filter: 'blur(80px)', pointerEvents: 'none' }} />}
      {isDark && <div style={{ position: 'absolute', bottom: '10%', right: '10%', width: 400, height: 400, borderRadius: '50%', background: 'radial-gradient(circle, #ec489922 0%, transparent 70%)', filter: 'blur(80px)', pointerEvents: 'none' }} />}
      <div style={{ maxWidth: 1100, margin: '0 auto', position: 'relative', zIndex: 1 }}>
        {isLuxury && <div style={{ textAlign: 'center', fontSize: '0.75rem', fontWeight: 800, color: accent, letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '1rem' }}>— Premium Collection —</div>}
        {block.title && <h2 style={{ fontSize: isLuxury ? '3rem' : '2rem', fontWeight: isLuxury ? 300 : 800, color: titleColor, textAlign: 'center', marginBottom: '0.5rem', letterSpacing: '-0.03em' }}>{block.title}</h2>}
        {isLuxury && <div style={{ width: 60, height: 2, background: accent, margin: '1rem auto' }} />}
        {block.subtitle && <p style={{ color: subtitleColor, textAlign: 'center', marginBottom: '2rem', fontSize: isLuxury ? '1.1rem' : '1rem' }}>{block.subtitle}</p>}

        {/* Category filter */}
        {categories.length > 1 && (
          <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center', marginBottom: '2rem', flexWrap: 'wrap' }}>
            {categories.map(cat => (
              <button key={cat} onClick={() => setActiveCategory(cat)}
                style={{ padding: '0.4rem 1rem', borderRadius: 50, border: `1px solid ${activeCategory === cat ? accent : '#e2e8f0'}`, background: activeCategory === cat ? accent : '#fff', color: activeCategory === cat ? '#fff' : '#64748b', fontWeight: 600, fontSize: '0.82rem', cursor: 'pointer', fontFamily: `'${font}', sans-serif` }}>
                {cat === 'all' ? 'הכל' : cat}
              </button>
            ))}
          </div>
        )}

        <div className="eco-grid">
          {filteredProducts.map((product, i) => {
            const pid = product.id || product.name;
            const hasImages = (product.images || []).length > 0;
            const allImages = [product.image, ...(product.images || [])].filter(Boolean);
            const activeImg = activeImages[pid] || allImages[0];
            const bundles = product.bundles || [];
            const variants = product.variants || [];
            const chosenBundle = selectedBundles[pid];

            return (
              <div key={i} className={glow.className} style={{
                background: isDark ? 'rgba(255,255,255,0.04)' : '#fff',
                backdropFilter: isDark ? 'blur(12px)' : 'none',
                borderRadius: isLuxury ? 8 : 18,
                overflow: 'hidden',
                boxShadow: isDark ? '0 8px 30px rgba(0,0,0,0.3)' : isLuxury ? '0 12px 40px rgba(0,0,0,0.08)' : '0 4px 24px rgba(0,0,0,0.07)',
                border: isDark ? '1px solid rgba(255,255,255,0.08)' : '1px solid rgba(0,0,0,0.05)',
                display: 'flex', flexDirection: 'column',
                ...glow.style,
              }}>
                {/* Image */}
                {activeImg ? (
                  <img src={activeImg} alt={product.name} loading="lazy" style={{ width: '100%', aspectRatio: '4/3', objectFit: 'cover' }} />
                ) : (
                  <div style={{ width: '100%', aspectRatio: '4/3', background: `${accent}10`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2.5rem' }}>🛍️</div>
                )}

                {/* Thumbnail strip */}
                {allImages.length > 1 && (
                  <div style={{ display: 'flex', gap: '0.4rem', padding: '0.5rem 1rem', borderBottom: '1px solid #f1f5f9' }}>
                    {allImages.map((img, ii) => (
                      <img key={ii} src={img} alt="" className={`eco-img-thumb ${activeImg === img ? 'active' : ''}`}
                        onClick={() => setActiveImages(prev => ({ ...prev, [pid]: img }))} />
                    ))}
                  </div>
                )}

                <div style={{ padding: '1rem', display: 'flex', flexDirection: 'column', flex: 1, gap: '0.5rem' }}>
                  {product.badge && (
                    <span style={{ background: `${accent}15`, color: accent, fontSize: '0.72rem', fontWeight: 700, padding: '0.2rem 0.6rem', borderRadius: 6, display: 'inline-block', width: 'fit-content' }}>{product.badge}</span>
                  )}
                  <h3 style={{ fontWeight: 700, color: isDark ? '#fff' : darkText, fontSize: '0.95rem', margin: 0 }}>{product.name}</h3>
                  {product.desc && <p style={{ color: isDark ? '#94a3b8' : '#94a3b8', fontSize: '0.8rem', lineHeight: 1.5, margin: 0 }}>{product.desc}</p>}

                  {/* Variants */}
                  {variants.map(v => (
                    <div key={v.name}>
                      <p style={{ fontSize: '0.75rem', fontWeight: 600, color: '#64748b', marginBottom: '0.25rem' }}>{v.name}:</p>
                      <div style={{ display: 'flex', gap: '0.3rem', flexWrap: 'wrap' }}>
                        {(v.options || []).map(opt => {
                          const isSelected = (selectedVariants[pid] || {})[v.name] === opt;
                          return (
                            <button key={opt} onClick={() => setSelectedVariants(prev => ({ ...prev, [pid]: { ...(prev[pid] || {}), [v.name]: opt } }))}
                              style={{ padding: '0.2rem 0.6rem', borderRadius: 6, border: `1px solid ${isSelected ? accent : '#e2e8f0'}`, background: isSelected ? `${accent}10` : '#fff', color: isSelected ? accent : '#64748b', fontSize: '0.75rem', fontWeight: 600, cursor: 'pointer' }}>
                              {opt}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}

                  {/* Bundles */}
                  {bundles.length > 0 && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', marginTop: '0.25rem' }}>
                      {bundles.map((b, bi) => {
                        const isSelected = chosenBundle && chosenBundle.qty === b.qty && chosenBundle.price === b.price;
                        return (
                          <button key={bi} className={`eco-bundle-btn ${isSelected ? 'selected' : ''}`}
                            onClick={() => setSelectedBundles(prev => ({ ...prev, [pid]: isSelected ? null : b }))}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                              <span style={{ fontSize: '0.82rem', fontWeight: 700, color: darkText }}>{b.qty} יחידות — <span style={{ color: accent }}>₪{b.price}</span></span>
                              {b.badge && <span style={{ background: `${accent}15`, color: accent, fontSize: '0.68rem', fontWeight: 700, padding: '0.1rem 0.5rem', borderRadius: 6 }}>{b.badge}</span>}
                            </div>
                            {b.label && <p style={{ fontSize: '0.72rem', color: '#64748b', margin: '0.15rem 0 0' }}>{b.label}</p>}
                          </button>
                        );
                      })}
                    </div>
                  )}

                  {/* Price + Add */}
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 'auto', paddingTop: '0.5rem' }}>
                    <div>
                      {product.original_price && !chosenBundle && (
                        <span style={{ color: '#94a3b8', fontSize: '0.75rem', textDecoration: 'line-through', marginLeft: '0.25rem' }}>{currency}{product.original_price}</span>
                      )}
                      <span style={{ fontSize: '1.2rem', fontWeight: 900, color: accent }}>
                        {currency}{chosenBundle ? chosenBundle.price : product.price}
                      </span>
                    </div>
                    {product.stock === 0 ? (
                      <span style={{ fontSize: '0.78rem', color: '#ef4444', fontWeight: 600 }}>אזל המלאי</span>
                    ) : (
                      <button onClick={() => addToCart({ ...product, id: pid })}
                        style={{ background: `linear-gradient(135deg, ${accent}, ${accent}cc)`, color: '#fff', border: 'none', borderRadius: 10, padding: '0.5rem 1rem', fontWeight: 700, fontSize: '0.82rem', cursor: 'pointer', fontFamily: `'${font}', sans-serif` }}>
                        + הוסף
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {filteredProducts.length === 0 && products.length > 0 && (
          <div style={{ textAlign: 'center', padding: '3rem', color: '#94a3b8' }}><p>אין מוצרים בקטגוריה זו</p></div>
        )}
        {products.length === 0 && (
          <div style={{ textAlign: 'center', padding: '4rem', color: '#94a3b8' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🛍️</div><p>הוסף מוצרים בעורך</p>
          </div>
        )}
      </div>

      {/* Floating cart */}
      {cartCount > 0 && (
        <button className="eco-cart-btn" onClick={() => setCartOpen(true)}
          style={{ background: `linear-gradient(135deg, ${accent}, ${accent}cc)`, color: '#fff', border: 'none', borderRadius: '50px', padding: '0.75rem 1.5rem', fontWeight: 700, fontSize: '0.9rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem', boxShadow: `0 8px 30px ${accent}55`, fontFamily: `'${font}', sans-serif` }}>
          🛒 {cartCount} פריטים | {currency}{total.toFixed(2)}
        </button>
      )}

      {/* Cart Modal */}
      {cartOpen && (
        <div className="eco-modal" onClick={() => setCartOpen(false)}>
          <div className="eco-modal-inner" onClick={e => e.stopPropagation()} style={{ fontFamily: `'${font}', sans-serif` }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
              <h3 style={{ fontWeight: 800, color: darkText, fontSize: '1.2rem' }}>🛒 עגלת הקניות</h3>
              <button onClick={() => setCartOpen(false)} style={{ background: '#f1f5f9', border: 'none', borderRadius: 8, padding: '0.3rem 0.6rem', cursor: 'pointer' }}>✕</button>
            </div>
            {cart.map(item => {
              const key = item.id + JSON.stringify(item.chosenVariants || {});
              return (
                <div key={key} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.75rem 0', borderBottom: '1px solid #f1f5f9' }}>
                  {item.image && <img src={item.image} alt="" style={{ width: 48, height: 48, borderRadius: 10, objectFit: 'cover' }} />}
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 600, color: darkText, fontSize: '0.9rem' }}>{item.name}</div>
                    {item.bundleLabel && <div style={{ fontSize: '0.72rem', color: accent }}>{item.bundleLabel}</div>}
                    {item.chosenVariants && Object.keys(item.chosenVariants).length > 0 && (
                      <div style={{ fontSize: '0.72rem', color: '#94a3b8' }}>{Object.entries(item.chosenVariants).map(([k, v]) => `${k}: ${v}`).join(' | ')}</div>
                    )}
                    <div style={{ color: accent, fontWeight: 700 }}>{currency}{(item.effectivePrice || parseFloat(item.price || 0)).toFixed(2)}</div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                    <button onClick={() => updateQty(key, -1)} style={{ width: 24, height: 24, border: '1px solid #e2e8f0', borderRadius: 6, cursor: 'pointer', background: '#fff', fontWeight: 700 }}>-</button>
                    <span style={{ fontWeight: 700, minWidth: 20, textAlign: 'center' }}>{item.qty}</span>
                    <button onClick={() => updateQty(key, 1)} style={{ width: 24, height: 24, border: '1px solid #e2e8f0', borderRadius: 6, cursor: 'pointer', background: '#fff', fontWeight: 700 }}>+</button>
                  </div>
                  <button onClick={() => removeFromCart(key)} style={{ color: '#ef4444', background: 'none', border: 'none', cursor: 'pointer' }}>✕</button>
                </div>
              );
            })}

            {/* Coupon */}
            {validCoupon && (
              <div style={{ marginTop: '0.75rem' }}>
                {couponApplied ? (
                  <div style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: 10, padding: '0.5rem 0.75rem', fontSize: '0.82rem', color: '#16a34a', fontWeight: 600 }}>✓ קופון הוחל — {couponDiscount}% הנחה!</div>
                ) : (
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <input value={coupon} onChange={e => { setCoupon(e.target.value); setCouponError(''); }} placeholder="קוד קופון"
                      style={{ flex: 1, height: 36, border: '1px solid #e2e8f0', borderRadius: 8, padding: '0 0.75rem', fontSize: '0.82rem', outline: 'none', fontFamily: `'${font}', sans-serif` }} />
                    <button onClick={applyCoupon} style={{ padding: '0 0.75rem', height: 36, background: '#f1f5f9', border: '1px solid #e2e8f0', borderRadius: 8, fontSize: '0.82rem', fontWeight: 600, cursor: 'pointer' }}>החל</button>
                  </div>
                )}
                {couponError && <p style={{ color: '#ef4444', fontSize: '0.75rem', marginTop: '0.25rem' }}>{couponError}</p>}
              </div>
            )}

            <div style={{ marginTop: '0.75rem' }}>
              {couponApplied && (
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', color: '#16a34a', marginBottom: '0.25rem' }}>
                  <span>הנחה ({couponDiscount}%)</span><span>-{currency}{discount.toFixed(2)}</span>
                </div>
              )}
              <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 800, fontSize: '1.1rem', color: darkText }}>
                <span>סה"כ</span><span>{currency}{subtotal.toFixed(2)}</span>
              </div>
            </div>
            <button onClick={() => { setCartOpen(false); setCheckoutStep('form'); }}
              style={{ width: '100%', marginTop: '1rem', background: `linear-gradient(135deg, ${accent}, ${accent}cc)`, color: '#fff', border: 'none', borderRadius: 14, padding: '0.9rem', fontWeight: 700, fontSize: '1rem', cursor: 'pointer', fontFamily: `'${font}', sans-serif` }}>
              המשך לתשלום →
            </button>
          </div>
        </div>
      )}

      {/* Checkout: Form */}
      {checkoutStep === 'form' && (
        <div className="eco-modal" onClick={() => setCheckoutStep(null)}>
          <div className="eco-modal-inner" onClick={e => e.stopPropagation()} style={{ fontFamily: `'${font}', sans-serif` }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <h3 style={{ fontWeight: 800, color: darkText, fontSize: '1.2rem' }}>פרטי הזמנה</h3>
              <button onClick={() => setCheckoutStep(null)} style={{ background: '#f1f5f9', border: 'none', borderRadius: 8, padding: '0.3rem 0.6rem', cursor: 'pointer' }}>✕</button>
            </div>

            {/* Progress steps */}
            <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.25rem', fontSize: '0.72rem', fontWeight: 700 }}>
              {['📋 פרטים', '✅ אישור'].map((s, i) => (
                <div key={i} style={{ flex: 1, padding: '0.4rem', borderRadius: 8, textAlign: 'center', background: i === 0 ? accent : '#f1f5f9', color: i === 0 ? '#fff' : '#94a3b8' }}>{s}</div>
              ))}
            </div>

            {cs.urgency_enabled && <UrgencyTimer minutes={cs.urgency_minutes || 15} accent={accent} font={font} />}

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {[
                { key: 'name', label: 'שם מלא', placeholder: 'ישראל ישראלי', type: 'text' },
                { key: 'phone', label: 'טלפון', placeholder: '050-0000000', type: 'tel' },
                { key: 'email', label: 'אימייל', placeholder: 'your@email.com', type: 'email', dir: 'ltr' },
              ].map(f => (
                <div key={f.key}>
                  <label style={{ fontSize: '0.82rem', color: '#64748b', fontWeight: 600, display: 'block', marginBottom: '0.25rem' }}>{f.label}</label>
                  <input type={f.type} required value={form[f.key]} onChange={e => setForm(p => ({ ...p, [f.key]: e.target.value }))} placeholder={f.placeholder} dir={f.dir || 'rtl'}
                    style={{ width: '100%', height: 40, border: '1px solid #e2e8f0', borderRadius: 10, padding: '0 0.75rem', fontSize: '0.9rem', outline: 'none', fontFamily: `'${font}', sans-serif`, boxSizing: 'border-box' }} />
                </div>
              ))}

              {/* Order summary */}
              <div style={{ background: '#f8fafc', borderRadius: 12, padding: '0.75rem' }}>
                {cart.map((i, idx) => (
                  <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', marginBottom: '0.2rem' }}>
                    <span>{i.name} x{i.qty}{i.bundleLabel ? ` (${i.bundleLabel})` : ''}</span>
                    <span style={{ fontWeight: 600 }}>{currency}{((i.effectivePrice || parseFloat(i.price || 0)) * i.qty).toFixed(2)}</span>
                  </div>
                ))}
                {couponApplied && (
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', color: '#16a34a' }}>
                    <span>הנחת קופון</span><span>-{currency}{discount.toFixed(2)}</span>
                  </div>
                )}
                {bumpAdded && (
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', color: accent }}>
                    <span>{cs.bump_title}</span><span>+{currency}{cs.bump_price}</span>
                  </div>
                )}
                <div style={{ borderTop: '1px solid #e2e8f0', paddingTop: '0.5rem', marginTop: '0.5rem', display: 'flex', justifyContent: 'space-between', fontWeight: 800 }}>
                  <span>סה"כ לתשלום</span><span style={{ color: accent }}>{currency}{total.toFixed(2)}</span>
                </div>
              </div>

              {/* Order Bump */}
              {cs.bump_enabled && (
                <div onClick={() => setBumpAdded(b => !b)}
                  style={{ border: `2px dashed ${bumpAdded ? accent : '#e2e8f0'}`, borderRadius: 12, padding: '0.75rem', cursor: 'pointer', background: bumpAdded ? `${accent}06` : '#fff', transition: 'all 0.15s' }}>
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem' }}>
                    <div style={{ width: 20, height: 20, borderRadius: 4, border: `2px solid ${bumpAdded ? accent : '#e2e8f0'}`, background: bumpAdded ? accent : '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: 2 }}>
                      {bumpAdded && <span style={{ color: '#fff', fontSize: '0.7rem', fontWeight: 900 }}>✓</span>}
                    </div>
                    <div>
                      <p style={{ fontWeight: 700, color: darkText, fontSize: '0.85rem', margin: 0 }}>⚡ {cs.bump_title || 'הוסף לסל'}</p>
                      {cs.bump_description && <p style={{ fontSize: '0.75rem', color: '#64748b', margin: '0.2rem 0 0' }}>{cs.bump_description}</p>}
                      <p style={{ fontWeight: 800, color: accent, fontSize: '0.9rem', margin: '0.2rem 0 0' }}>רק {currency}{cs.bump_price}</p>
                    </div>
                  </div>
                </div>
              )}

              <button type="submit"
                style={{ background: `linear-gradient(135deg, ${accent}, ${accent}cc)`, color: '#fff', border: 'none', borderRadius: 14, padding: '0.9rem', fontWeight: 700, fontSize: '1rem', cursor: 'pointer', fontFamily: `'${font}', sans-serif`, marginTop: '0.25rem' }}>
                {cs.upsell_enabled ? 'המשך →' : 'שלח הזמנה ✓'}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Upsell screen */}
      {checkoutStep === 'upsell' && (
        <div className="eco-modal">
          <div className="eco-modal-inner" onClick={e => e.stopPropagation()} style={{ fontFamily: `'${font}', sans-serif` }}>
            <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
              <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>🎉</div>
              <h3 style={{ fontWeight: 800, color: darkText, fontSize: '1.2rem' }}>ההזמנה ממתינה!</h3>
              <p style={{ color: '#64748b', fontSize: '0.85rem' }}>לפני שנאשר — יש לנו הצעה מיוחדת עבורך:</p>
            </div>
            <div style={{ border: `2px solid ${accent}`, borderRadius: 16, padding: '1rem', marginBottom: '1rem', background: `${accent}05` }}>
              {cs.upsell_image && <img src={cs.upsell_image} alt="" style={{ width: '100%', height: 140, objectFit: 'cover', borderRadius: 10, marginBottom: '0.75rem' }} />}
              <h4 style={{ fontWeight: 800, color: darkText, margin: '0 0 0.25rem' }}>{cs.upsell_title}</h4>
              {cs.upsell_description && <p style={{ color: '#64748b', fontSize: '0.85rem', margin: '0 0 0.75rem' }}>{cs.upsell_description}</p>}
              <p style={{ fontWeight: 900, color: accent, fontSize: '1.3rem', margin: 0 }}>{currency}{cs.upsell_price}</p>
            </div>
            <button onClick={() => { setUpsellAccepted(true); setCheckoutStep('done'); }}
              style={{ width: '100%', background: `linear-gradient(135deg, ${accent}, ${accent}cc)`, color: '#fff', border: 'none', borderRadius: 14, padding: '0.85rem', fontWeight: 700, fontSize: '0.95rem', cursor: 'pointer', marginBottom: '0.5rem', fontFamily: `'${font}', sans-serif` }}>
              ✓ כן! הוסף לי את זה
            </button>
            <button onClick={() => setCheckoutStep('done')}
              style={{ width: '100%', background: 'none', border: '1px solid #e2e8f0', borderRadius: 14, padding: '0.7rem', fontWeight: 600, fontSize: '0.85rem', cursor: 'pointer', color: '#94a3b8', fontFamily: `'${font}', sans-serif` }}>
              לא תודה, המשך לאישור
            </button>
          </div>
        </div>
      )}

      {/* Done screen */}
      {checkoutStep === 'done' && (
        <div className="eco-modal">
          <div className="eco-modal-inner" onClick={e => e.stopPropagation()} style={{ fontFamily: `'${font}', sans-serif`, textAlign: 'center', padding: '2.5rem 1.5rem' }}>
            <div style={{ fontSize: '3.5rem', marginBottom: '1rem' }}>🎉</div>
            <h3 style={{ fontWeight: 800, color: darkText, fontSize: '1.4rem', marginBottom: '0.5rem' }}>ההזמנה התקבלה!</h3>
            <p style={{ color: '#64748b', marginBottom: '0.5rem' }}>תודה {form.name}! ניצור איתך קשר בהקדם.</p>
            {upsellAccepted && <p style={{ color: accent, fontWeight: 600, fontSize: '0.85rem', marginBottom: '0.5rem' }}>✓ Upsell נוסף להזמנה!</p>}
            <p style={{ fontWeight: 800, color: darkText, fontSize: '1.1rem' }}>סה"כ: {currency}{total.toFixed(2)}</p>
            <button onClick={() => { setCheckoutStep(null); setCart([]); setBumpAdded(false); setUpsellAccepted(false); setForm({ name: '', phone: '', email: '' }); }}
              style={{ marginTop: '1.5rem', background: `linear-gradient(135deg, ${accent}, ${accent}cc)`, color: '#fff', border: 'none', borderRadius: 12, padding: '0.75rem 2rem', fontWeight: 700, cursor: 'pointer', fontFamily: `'${font}', sans-serif` }}>
              סגור
            </button>
          </div>
        </div>
      )}
    </section>
  );
}