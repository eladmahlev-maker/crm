import { useState } from 'react';

export default function EcommerceBlock({ block, design }) {
  const accent = design?.accentColor || '#6366f1';
  const font = design?.fontFamily || 'Heebo';
  const darkText = design?.darkText || '#0f172a';
  const lightBg = design?.lightBg || '#f8fafc';

  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [form, setForm] = useState({ name: '', phone: '', email: '' });
  const [submitted, setSubmitted] = useState(false);
  const [activeCategory, setActiveCategory] = useState('all');
  const [coupon, setCoupon] = useState('');
  const [couponApplied, setCouponApplied] = useState(false);
  const [couponError, setCouponError] = useState('');

  const products = block.products || [];
  const currency = block.currency || '₪';
  const validCoupon = block.coupon_code || '';
  const couponDiscount = block.coupon_discount || 10; // percent

  // Categories
  const categories = ['all', ...new Set(products.filter(p => p.category).map(p => p.category))];
  const filteredProducts = activeCategory === 'all' ? products : products.filter(p => p.category === activeCategory);

  const applyCoupon = () => {
    if (coupon.trim().toUpperCase() === validCoupon.toUpperCase()) {
      setCouponApplied(true);
      setCouponError('');
    } else {
      setCouponError('קוד קופון לא תקין');
    }
  };

  const addToCart = (product) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === product.id);
      if (existing) return prev.map(i => i.id === product.id ? { ...i, qty: i.qty + 1 } : i);
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const removeFromCart = (id) => setCart(prev => prev.filter(i => i.id !== id));
  const updateQty = (id, delta) => setCart(prev =>
    prev.map(i => i.id === id ? { ...i, qty: Math.max(1, i.qty + delta) } : i)
  );

  const subtotal = cart.reduce((s, i) => s + (parseFloat(i.price || 0) * i.qty), 0);
  const discount = couponApplied ? subtotal * (couponDiscount / 100) : 0;
  const total = subtotal - discount;
  const cartCount = cart.reduce((s, i) => s + i.qty, 0);

  const handleSubmit = async (e) => {
    e.preventDefault();
    // Save lead with order details
    const { base44: sdk } = await import('@/api/base44Client');
    await sdk.entities.Lead.create({
      name: form.name,
      phone: form.phone,
      email: form.email,
      source: 'website',
      notes: `הזמנה: ${cart.map(i => `${i.name} x${i.qty}`).join(', ')} | סה"כ: ${currency}${total.toFixed(2)}`,
      status: 'new',
    });
    setSubmitted(true);
  };

  const css = `
    .eco-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 1.25rem; }
    @media (max-width: 600px) { .eco-grid { grid-template-columns: 1fr 1fr; gap: 0.75rem; } }
    .eco-cart-btn { position: fixed; bottom: 80px; left: 20px; z-index: 1000; }
    .eco-modal { position: fixed; inset: 0; z-index: 2000; background: rgba(0,0,0,0.6); display: flex; align-items: flex-end; justify-content: center; }
    @media (min-width: 640px) { .eco-modal { align-items: center; } }
    .eco-modal-inner { background: #fff; width: 100%; max-width: 500px; border-radius: 24px 24px 0 0; max-height: 85vh; overflow-y: auto; padding: 1.5rem; }
    @media (min-width: 640px) { .eco-modal-inner { border-radius: 24px; } }
  `;

  return (
    <section style={{ background: lightBg, padding: '4rem 20px', fontFamily: `'${font}', sans-serif` }}>
      <style>{css}</style>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        {block.title && <h2 style={{ fontSize: '2rem', fontWeight: 800, color: darkText, textAlign: 'center', marginBottom: '0.5rem', letterSpacing: '-0.025em' }}>{block.title}</h2>}
        {block.subtitle && <p style={{ color: '#64748b', textAlign: 'center', marginBottom: '2rem' }}>{block.subtitle}</p>}

        {/* Category filter */}
        {categories.length > 1 && (
          <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center', marginBottom: '2rem', flexWrap: 'wrap' }}>
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                style={{
                  padding: '0.4rem 1rem', borderRadius: 50, border: `1px solid ${activeCategory === cat ? accent : '#e2e8f0'}`,
                  background: activeCategory === cat ? accent : '#fff',
                  color: activeCategory === cat ? '#fff' : '#64748b',
                  fontWeight: 600, fontSize: '0.82rem', cursor: 'pointer',
                  fontFamily: `'${font}', sans-serif`,
                }}
              >
                {cat === 'all' ? 'הכל' : cat}
              </button>
            ))}
          </div>
        )}

        <div className="eco-grid">
          {filteredProducts.map((product, i) => (
            <div key={i} style={{ background: '#fff', borderRadius: 18, overflow: 'hidden', boxShadow: '0 4px 24px rgba(0,0,0,0.07)', border: '1px solid rgba(0,0,0,0.05)', display: 'flex', flexDirection: 'column' }}>
              {product.image ? (
                <img src={product.image} alt={product.name} loading="lazy" style={{ width: '100%', aspectRatio: '4/3', objectFit: 'cover' }} />
              ) : (
                <div style={{ width: '100%', aspectRatio: '4/3', background: `${accent}10`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2.5rem' }}>🛍️</div>
              )}
              <div style={{ padding: '1rem', display: 'flex', flexDirection: 'column', flex: 1 }}>
                <div style={{ height: '1.6rem', marginBottom: '0.5rem' }}>
                  {product.badge && <span style={{ background: `${accent}15`, color: accent, fontSize: '0.72rem', fontWeight: 700, padding: '0.2rem 0.6rem', borderRadius: 6, display: 'inline-block' }}>{product.badge}</span>}
                </div>
                <div style={{ flex: 1 }}>
                  <h3 style={{ fontWeight: 700, color: darkText, fontSize: '0.95rem', marginBottom: '0.25rem' }}>{product.name}</h3>
                  {product.desc && <p style={{ color: '#94a3b8', fontSize: '0.8rem', lineHeight: 1.5, margin: 0 }}>{product.desc}</p>}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem', marginTop: '0.75rem' }}>
                  <div style={{ minHeight: '2rem', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>
                    <div style={{ height: '1rem', marginBottom: '0.1rem' }}>
                      {product.original_price && <span style={{ color: '#94a3b8', fontSize: '0.75rem', textDecoration: 'line-through', marginLeft: '0.25rem' }}>{currency}{product.original_price}</span>}
                    </div>
                    <span style={{ fontSize: '1.2rem', fontWeight: 900, color: accent }}>{currency}{product.price}</span>
                  </div>
                  {product.stock === 0 ? (
                    <span style={{ fontSize: '0.78rem', color: '#ef4444', fontWeight: 600, alignSelf: 'flex-end' }}>אזל המלאי</span>
                  ) : (
                    <button
                      onClick={() => addToCart({ ...product, id: product.id || i })}
                      style={{ background: `linear-gradient(135deg, ${accent}, ${accent}cc)`, color: '#fff', border: 'none', borderRadius: 10, padding: '0.5rem 1rem', fontWeight: 700, fontSize: '0.82rem', cursor: 'pointer', fontFamily: `'${font}', sans-serif`, alignSelf: 'flex-end' }}
                    >
                      + הוסף
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredProducts.length === 0 && products.length > 0 && (
          <div style={{ textAlign: 'center', padding: '3rem', color: '#94a3b8' }}>
            <p>אין מוצרים בקטגוריה זו</p>
          </div>
        )}
        {products.length === 0 && (
          <div style={{ textAlign: 'center', padding: '4rem', color: '#94a3b8' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🛍️</div>
            <p>הוסף מוצרים בעורך</p>
          </div>
        )}
      </div>

      {/* Floating cart button */}
      {cartCount > 0 && (
        <button
          className="eco-cart-btn"
          onClick={() => setCartOpen(true)}
          style={{ background: `linear-gradient(135deg, ${accent}, ${accent}cc)`, color: '#fff', border: 'none', borderRadius: '50px', padding: '0.75rem 1.5rem', fontWeight: 700, fontSize: '0.9rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem', boxShadow: `0 8px 30px ${accent}55`, fontFamily: `'${font}', sans-serif` }}
        >
          🛒 {cartCount} פריטים | {currency}{total.toFixed(2)}
        </button>
      )}

      {/* Cart Modal */}
      {cartOpen && (
        <div className="eco-modal" onClick={() => setCartOpen(false)}>
          <div className="eco-modal-inner" onClick={e => e.stopPropagation()} style={{ fontFamily: `'${font}', sans-serif` }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
              <h3 style={{ fontWeight: 800, color: darkText, fontSize: '1.2rem' }}>🛒 עגלת הקניות</h3>
              <button onClick={() => setCartOpen(false)} style={{ background: '#f1f5f9', border: 'none', borderRadius: 8, padding: '0.3rem 0.6rem', cursor: 'pointer', fontSize: '1rem' }}>✕</button>
            </div>
            {cart.map(item => (
              <div key={item.id} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.75rem 0', borderBottom: '1px solid #f1f5f9' }}>
                {item.image && <img src={item.image} alt={item.name} style={{ width: 48, height: 48, borderRadius: 10, objectFit: 'cover' }} />}
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600, color: darkText, fontSize: '0.9rem' }}>{item.name}</div>
                  <div style={{ color: accent, fontWeight: 700 }}>{currency}{item.price}</div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <button onClick={() => updateQty(item.id, -1)} style={{ width: 24, height: 24, border: '1px solid #e2e8f0', borderRadius: 6, cursor: 'pointer', background: '#fff', fontWeight: 700 }}>-</button>
                  <span style={{ fontWeight: 700, minWidth: 20, textAlign: 'center' }}>{item.qty}</span>
                  <button onClick={() => updateQty(item.id, 1)} style={{ width: 24, height: 24, border: '1px solid #e2e8f0', borderRadius: 6, cursor: 'pointer', background: '#fff', fontWeight: 700 }}>+</button>
                </div>
                <button onClick={() => removeFromCart(item.id)} style={{ color: '#ef4444', background: 'none', border: 'none', cursor: 'pointer', fontSize: '0.85rem' }}>✕</button>
              </div>
            ))}
            {/* Coupon */}
            {validCoupon && (
              <div style={{ marginTop: '0.75rem' }}>
                {couponApplied ? (
                  <div style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: 10, padding: '0.5rem 0.75rem', fontSize: '0.82rem', color: '#16a34a', fontWeight: 600 }}>
                    ✓ קופון הוחל — {couponDiscount}% הנחה!
                  </div>
                ) : (
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <input
                      value={coupon}
                      onChange={e => { setCoupon(e.target.value); setCouponError(''); }}
                      placeholder="קוד קופון"
                      style={{ flex: 1, height: 36, border: '1px solid #e2e8f0', borderRadius: 8, padding: '0 0.75rem', fontSize: '0.82rem', outline: 'none', fontFamily: `'${font}', sans-serif` }}
                    />
                    <button onClick={applyCoupon} style={{ padding: '0 0.75rem', height: 36, background: '#f1f5f9', border: '1px solid #e2e8f0', borderRadius: 8, fontSize: '0.82rem', fontWeight: 600, cursor: 'pointer' }}>החל</button>
                  </div>
                )}
                {couponError && <p style={{ color: '#ef4444', fontSize: '0.75rem', marginTop: '0.25rem' }}>{couponError}</p>}
              </div>
            )}
            <div style={{ marginTop: '0.75rem' }}>
              {couponApplied && (
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', color: '#16a34a', marginBottom: '0.25rem' }}>
                  <span>הנחה ({couponDiscount}%)</span>
                  <span>-{currency}{discount.toFixed(2)}</span>
                </div>
              )}
              <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 800, fontSize: '1.1rem', color: darkText }}>
                <span>סה"כ</span>
                <span>{currency}{total.toFixed(2)}</span>
              </div>
            </div>
            <button
              onClick={() => { setCartOpen(false); setCheckoutOpen(true); }}
              style={{ width: '100%', marginTop: '1rem', background: `linear-gradient(135deg, ${accent}, ${accent}cc)`, color: '#fff', border: 'none', borderRadius: 14, padding: '0.9rem', fontWeight: 700, fontSize: '1rem', cursor: 'pointer', fontFamily: `'${font}', sans-serif` }}
            >
              המשך לתשלום
            </button>
          </div>
        </div>
      )}

      {/* Checkout Modal */}
      {checkoutOpen && (
        <div className="eco-modal" onClick={() => !submitted && setCheckoutOpen(false)}>
          <div className="eco-modal-inner" onClick={e => e.stopPropagation()} style={{ fontFamily: `'${font}', sans-serif` }}>
            {submitted ? (
              <div style={{ textAlign: 'center', padding: '2rem' }}>
                <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🎉</div>
                <h3 style={{ fontWeight: 800, color: darkText, fontSize: '1.3rem', marginBottom: '0.5rem' }}>ההזמנה התקבלה!</h3>
                <p style={{ color: '#64748b' }}>ניצור איתך קשר בהקדם לאישור ותיאום.</p>
                <button
                  onClick={() => { setCheckoutOpen(false); setCart([]); setSubmitted(false); }}
                  style={{ marginTop: '1.5rem', background: `linear-gradient(135deg, ${accent}, ${accent}cc)`, color: '#fff', border: 'none', borderRadius: 12, padding: '0.75rem 2rem', fontWeight: 700, cursor: 'pointer' }}
                >סגור</button>
              </div>
            ) : (
              <>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
                  <h3 style={{ fontWeight: 800, color: darkText, fontSize: '1.2rem' }}>פרטי הזמנה</h3>
                  <button onClick={() => setCheckoutOpen(false)} style={{ background: '#f1f5f9', border: 'none', borderRadius: 8, padding: '0.3rem 0.6rem', cursor: 'pointer' }}>✕</button>
                </div>
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  {[
                    { key: 'name', label: 'שם מלא', placeholder: 'ישראל ישראלי', type: 'text' },
                    { key: 'phone', label: 'טלפון', placeholder: '050-0000000', type: 'tel' },
                    { key: 'email', label: 'אימייל', placeholder: 'your@email.com', type: 'email', dir: 'ltr' },
                  ].map(f => (
                    <div key={f.key}>
                      <label style={{ fontSize: '0.82rem', color: '#64748b', fontWeight: 600, display: 'block', marginBottom: '0.25rem' }}>{f.label}</label>
                      <input
                        type={f.type}
                        required
                        value={form[f.key]}
                        onChange={e => setForm(p => ({ ...p, [f.key]: e.target.value }))}
                        placeholder={f.placeholder}
                        dir={f.dir || 'rtl'}
                        style={{ width: '100%', height: 40, border: '1px solid #e2e8f0', borderRadius: 10, padding: '0 0.75rem', fontSize: '0.9rem', outline: 'none', fontFamily: `'${font}', sans-serif`, boxSizing: 'border-box' }}
                      />
                    </div>
                  ))}
                  <div style={{ background: '#f8fafc', borderRadius: 12, padding: '0.75rem', marginTop: '0.25rem' }}>
                    {cart.map(i => (
                      <div key={i.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '0.25rem' }}>
                        <span>{i.name} x{i.qty}</span>
                        <span style={{ fontWeight: 600 }}>{currency}{(parseFloat(i.price) * i.qty).toFixed(2)}</span>
                      </div>
                    ))}
                    <div style={{ borderTop: '1px solid #e2e8f0', paddingTop: '0.5rem', marginTop: '0.5rem', display: 'flex', justifyContent: 'space-between', fontWeight: 800 }}>
                      <span>סה"כ</span>
                      <span style={{ color: accent }}>{currency}{total.toFixed(2)}</span>
                    </div>
                  </div>
                  <button
                    type="submit"
                    style={{ background: `linear-gradient(135deg, ${accent}, ${accent}cc)`, color: '#fff', border: 'none', borderRadius: 14, padding: '0.9rem', fontWeight: 700, fontSize: '1rem', cursor: 'pointer', fontFamily: `'${font}', sans-serif`, marginTop: '0.5rem' }}
                  >
                    שלח הזמנה ✓
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </section>
  );
}