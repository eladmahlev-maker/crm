import { useState, useEffect } from 'react';
import { X, GripVertical, Trash2, ChevronUp, ChevronDown, Settings, Plus, Monitor, Tablet, Smartphone, Tag, Layers } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import ProductPickerPanel from './ProductPickerPanel';
import ImageUploadField from '@/components/shared/ImageUploadField';
import { BUTTON_ANIMATIONS } from './block-renderers/buttonAnimations';
import BlockTypographyEditor from './BlockTypographyEditor';
import PricingPlansEditor from './PricingPlansEditor';

// Floating toolbar above a block
export function BlockToolbar({ onMoveUp, onMoveDown, onDelete, onEdit, dragHandleProps }) {
  return (
    <div
      className="absolute top-2 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1 bg-gray-900/90 backdrop-blur-sm rounded-xl px-2 py-1.5 shadow-2xl border border-white/10"
      style={{ whiteSpace: 'nowrap' }}
    >
      <span {...dragHandleProps} className="cursor-grab active:cursor-grabbing px-1">
        <GripVertical className="w-3.5 h-3.5 text-gray-400" />
      </span>
      <div className="w-px h-4 bg-white/10" />
      <button onClick={onMoveUp} className="p-1 text-gray-400 hover:text-white transition-colors" title="העבר למעלה">
        <ChevronUp className="w-3.5 h-3.5" />
      </button>
      <button onClick={onMoveDown} className="p-1 text-gray-400 hover:text-white transition-colors" title="העבר למטה">
        <ChevronDown className="w-3.5 h-3.5" />
      </button>
      <div className="w-px h-4 bg-white/10" />
      <button onClick={onEdit} className="p-1 text-blue-400 hover:text-blue-300 transition-colors" title="ערוך">
        <Settings className="w-3.5 h-3.5" />
      </button>
      <button onClick={onDelete} className="p-1 text-red-400 hover:text-red-300 transition-colors" title="מחק">
        <Trash2 className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}

// Field labels in Hebrew
const FIELD_LABELS = {
  title: 'כותרת', subtitle: 'כותרת משנה', content: 'תוכן', description: 'תיאור',
  cta_primary: 'כפתור ראשי', cta_secondary: 'כפתור משני', phone: 'טלפון',
  image: 'תמונה', logo: 'לוגו', avatar: 'אווטר', cover_image: 'תמונת רקע',
  video_url: 'קישור וידאו', badge: 'תג', heading: 'כותרת',
  subheading: 'כותרת משנה', button_text: 'טקסט כפתור', button_url: 'קישור כפתור',
  name: 'שם', role: 'תפקיד', bio: 'ביוגרפיה', q: 'שאלה', a: 'תשובה',
  value: 'ערך / מספר', label: 'תווית', icon: 'אייקון', desc: 'תיאור קצר',
  src: 'תמונה', alt: 'טקסט חלופי',
  price: 'מחיר', original_price: 'מחיר מקורי (חציה)', category: 'קטגוריה',
  stock: 'מלאי (0=אזל)', currency: 'סמל מטבע', coupon_code: 'קוד קופון',
  coupon_discount: 'אחוז הנחה בקופון',
  brand: 'שם המותג', cta: 'טקסט כפתור CTA',
};

const label = (key) => FIELD_LABELS[key] || key;

// Field keys that should use the image upload UI
const IMAGE_FIELDS = new Set(['image', 'logo', 'avatar', 'cover_image', 'src', 'bg_image']);

// Generic single string field — auto-detects image fields and uses ImageUploadField
function StrField({ fieldKey, value, onChange }) {
  if (IMAGE_FIELDS.has(fieldKey)) {
    return <ImageUploadField label={label(fieldKey)} value={value} onChange={onChange} />;
  }
  const isLong = typeof value === 'string' && (value.length > 80 || ['content', 'description', 'bio', 'subtitle'].includes(fieldKey));
  return (
    <div>
      <Label className="text-xs text-muted-foreground mb-1 block">{label(fieldKey)}</Label>
      {isLong ? (
        <Textarea value={value || ''} onChange={e => onChange(e.target.value)} className="text-sm resize-none h-20" />
      ) : (
        <Input value={value || ''} onChange={e => onChange(e.target.value)} className="h-8 text-sm" />
      )}
    </div>
  );
}

// Specialized navbar settings: merge with hero + custom colors
function NavbarSettings({ data, update }) {
  const merge = !!data.merge_with_hero;
  return (
    <div className="rounded-xl border border-indigo-200 bg-indigo-50/50 p-3 space-y-3">
      <div className="flex items-start gap-2">
        <Layers className="w-4 h-4 text-indigo-600 mt-0.5 shrink-0" />
        <div className="flex-1">
          <Label className="text-xs font-bold text-indigo-900 block mb-0.5">הגדרות תפריט</Label>
          <p className="text-[10px] text-indigo-700/70">התאם את התפריט לעיצוב שלך</p>
        </div>
      </div>

      {/* Merge with hero toggle */}
      <label className="flex items-start gap-2 p-2.5 rounded-lg bg-white border border-indigo-200 cursor-pointer hover:border-indigo-400 transition-colors">
        <input
          type="checkbox"
          checked={merge}
          onChange={e => update('merge_with_hero', e.target.checked)}
          className="mt-0.5 w-4 h-4 accent-indigo-600 cursor-pointer"
        />
        <div className="flex-1">
          <span className="text-xs font-semibold text-foreground block">מזג עם ההירו</span>
          <span className="text-[10px] text-muted-foreground leading-tight block mt-0.5">
            התפריט יושב מעל ההירו ויקבל את הרקע שלו (לא מומלץ אם ההירו בהיר)
          </span>
        </div>
      </label>

      {/* Custom colors — hidden when merging */}
      {!merge && (
        <div className="space-y-2 pt-1">
          <p className="text-[10px] font-semibold text-indigo-900/70">צבעים מותאמים (אופציונלי)</p>

          <div>
            <Label className="text-[10px] text-muted-foreground mb-1 block">צבע רקע</Label>
            <div className="flex gap-1.5 items-center">
              <input
                type="color"
                value={data.bg_color_custom || '#ffffff'}
                onChange={e => update('bg_color_custom', e.target.value)}
                className="w-8 h-8 rounded border border-border cursor-pointer"
              />
              <Input
                value={data.bg_color_custom || ''}
                onChange={e => update('bg_color_custom', e.target.value)}
                placeholder="ברירת מחדל"
                className="h-8 text-xs flex-1 font-mono"
              />
              {data.bg_color_custom && (
                <button onClick={() => update('bg_color_custom', '')} className="text-[10px] text-red-500 hover:text-red-700 px-1">איפוס</button>
              )}
            </div>
          </div>

          <div>
            <Label className="text-[10px] text-muted-foreground mb-1 block">צבע טקסט</Label>
            <div className="flex gap-1.5 items-center">
              <input
                type="color"
                value={data.text_color_custom || '#0f172a'}
                onChange={e => update('text_color_custom', e.target.value)}
                className="w-8 h-8 rounded border border-border cursor-pointer"
              />
              <Input
                value={data.text_color_custom || ''}
                onChange={e => update('text_color_custom', e.target.value)}
                placeholder="ברירת מחדל"
                className="h-8 text-xs flex-1 font-mono"
              />
              {data.text_color_custom && (
                <button onClick={() => update('text_color_custom', '')} className="text-[10px] text-red-500 hover:text-red-700 px-1">איפוס</button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// Array-of-objects editor (items, values, members, stats, logos, images, etc.)
function ArrayEditor({ fieldKey, items, onChange, defaultItem }) {
  const addItem = () => onChange([...items, { ...defaultItem }]);
  const removeItem = (i) => onChange(items.filter((_, idx) => idx !== i));
  const updateItem = (i, k, v) => {
    const next = [...items];
    next[i] = { ...next[i], [k]: v };
    onChange(next);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <Label className="text-xs font-semibold text-muted-foreground">{label(fieldKey)} ({items.length})</Label>
        <button onClick={addItem} className="flex items-center gap-1 text-xs text-primary hover:text-primary/80 font-medium transition-colors">
          <Plus className="w-3 h-3" /> הוסף
        </button>
      </div>
      <div className="space-y-2">
        {items.map((item, i) => (
          <div key={i} className="border border-border rounded-xl p-3 bg-muted/20 space-y-2 relative">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs font-semibold text-muted-foreground">פריט {i + 1}</span>
              <button onClick={() => removeItem(i)} className="text-muted-foreground hover:text-red-500 transition-colors">
                <X className="w-3 h-3" />
              </button>
            </div>
            {Object.entries(item)
              .filter(([k, v]) => typeof v === 'string' || typeof v === 'number')
              .map(([k, v]) => (
                IMAGE_FIELDS.has(k) ? (
                  <ImageUploadField
                    key={k}
                    label={label(k)}
                    value={v}
                    onChange={val => updateItem(i, k, val)}
                  />
                ) : (
                  <div key={k}>
                    <Label className="text-xs text-muted-foreground">{label(k)}</Label>
                    <Input value={v || ''} onChange={e => updateItem(i, k, e.target.value)} className="h-7 text-xs mt-0.5" />
                  </div>
                )
              ))}
          </div>
        ))}
        {items.length === 0 && (
          <div className="text-center py-4 text-muted-foreground text-xs border border-dashed border-border rounded-xl">
            אין פריטים — לחץ הוסף
          </div>
        )}
      </div>
    </div>
  );
}

// Default items for each array field
const DEFAULT_ITEMS = {
  items:    { title: 'כותרת', desc: 'תיאור', icon: '✓' },
  values:   { icon: '✨', title: 'כותרת', desc: 'תיאור' },
  members:  { name: 'שם', role: 'תפקיד', bio: '', image: '' },
  stats:    { value: '0', label: 'תווית' },
  logos:    { name: 'לוגו', image: '' },
  images:   { src: '', alt: '' },
  plans:    { name: 'פלאן', price: '0', features: '' },
  faq:      { q: 'שאלה?', a: 'תשובה' },
  products: { name: 'מוצר חדש', price: '0', original_price: '', desc: '', image: '', badge: '', category: '', stock: '' },
};

// Heading tag selector for title/subtitle fields
function HeadingTagSelector({ value = '', onChange }) {
  const tags = ['h1', 'h2', 'h3', 'h4', 'p'];
  return (
    <div className="flex gap-1 mt-1">
      {tags.map(tag => (
        <button
          key={tag}
          onClick={() => onChange(value === tag ? '' : tag)}
          className={`px-2 py-0.5 text-[10px] font-bold rounded border transition-all ${
            value === tag
              ? 'border-indigo-500 bg-indigo-500/20 text-indigo-300'
              : 'border-gray-700 text-gray-600 hover:border-gray-500 hover:text-gray-400'
          }`}
        >
          {tag.toUpperCase()}
        </button>
      ))}
      <span className="text-[9px] text-gray-600 self-center mr-1">תייג כ-heading לגוגל</span>
    </div>
  );
}

// Fields to skip entirely (handled by specialized editors or internal-only)
const SKIP_FIELDS = new Set([
  'id', 'type', 'variant', 'templateId', 'bg_style', 'hide_on', 'heading_tags',
  // Navbar-specific (handled by NavbarSettings)
  'merge_with_hero', 'bg_color_custom', 'text_color_custom',
  // Button animation — handled by ButtonAnimationSelector
  'button_animation',
  // Hover glow — handled by HoverGlowSelector
  'enable_hover_glow', 'hover_glow_color',
  // Typography — handled by BlockTypographyEditor
  'typography',
]);

// Hover Glow selector — for blocks with cards
function HoverGlowSelector({ enabled, color, onToggle, onColorChange }) {
  return (
    <div className="rounded-xl border border-pink-200 bg-pink-50/50 p-3 space-y-2">
      <div className="flex items-start gap-2">
        <span className="text-base leading-none">✨</span>
        <div className="flex-1">
          <Label className="text-xs font-bold text-pink-900 block mb-0.5">זוהר במעבר עכבר (Hover Glow)</Label>
          <p className="text-[10px] text-pink-700/70">אפקט הילה צבעונית כשהמשתמש עובר עם העכבר על הכרטיסיות</p>
        </div>
      </div>
      <label className="flex items-center gap-2 p-2 rounded-lg bg-white border border-pink-200 cursor-pointer hover:border-pink-400 transition-colors">
        <input
          type="checkbox"
          checked={!!enabled}
          onChange={e => onToggle(e.target.checked)}
          className="w-4 h-4 accent-pink-600 cursor-pointer"
        />
        <span className="text-xs font-semibold text-foreground">הפעל אפקט זוהר</span>
      </label>
      {enabled && (
        <div className="space-y-1 pt-1">
          <Label className="text-[10px] text-muted-foreground">צבע הזוהר</Label>
          <div className="flex gap-1.5 items-center">
            <input
              type="color"
              value={color || '#6366f1'}
              onChange={e => onColorChange(e.target.value)}
              className="w-8 h-8 rounded border border-border cursor-pointer"
            />
            <Input
              value={color || ''}
              onChange={e => onColorChange(e.target.value)}
              placeholder="#6366f1"
              className="h-8 text-xs flex-1 font-mono"
            />
          </div>
        </div>
      )}
    </div>
  );
}

// Button animation selector — shown for any block with a CTA button
function ButtonAnimationSelector({ value = 'none', onChange }) {
  return (
    <div className="rounded-xl border border-purple-200 bg-purple-50/50 p-3 space-y-2">
      <div className="flex items-start gap-2">
        <span className="text-base leading-none">✨</span>
        <div className="flex-1">
          <Label className="text-xs font-bold text-purple-900 block mb-0.5">אנימציית כפתורים</Label>
          <p className="text-[10px] text-purple-700/70">בחר אפקט לכפתורי הקריאה לפעולה (CTA)</p>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-1.5">
        {BUTTON_ANIMATIONS.map(anim => (
          <button
            key={anim.id}
            onClick={() => onChange(anim.id)}
            className={`px-2 py-1.5 rounded-lg text-[10px] font-semibold border transition-all ${
              (value || 'none') === anim.id
                ? 'border-purple-500 bg-purple-500 text-white shadow-sm'
                : 'border-purple-200 bg-white text-purple-900 hover:border-purple-400'
            }`}
          >
            {anim.label}
          </button>
        ))}
      </div>
    </div>
  );
}

// Device visibility selector
function DeviceVisibilityEditor({ value = [], onChange }) {
  const devices = [
    { id: 'desktop', label: 'דסקטופ', icon: Monitor },
    { id: 'tablet',  label: 'טאבלט',  icon: Tablet },
    { id: 'mobile',  label: 'מובייל', icon: Smartphone },
  ];
  const toggle = (id) => {
    const next = value.includes(id) ? value.filter(d => d !== id) : [...value, id];
    onChange(next);
  };
  return (
    <div className="rounded-xl border border-border bg-muted/20 p-3">
      <Label className="text-xs font-semibold text-muted-foreground mb-2 block">הסתר בלוק על:</Label>
      <div className="flex gap-2">
        {devices.map(({ id, label, icon: Icon }) => {
          const hidden = value.includes(id);
          return (
            <button
              key={id}
              onClick={() => toggle(id)}
              className={`flex-1 flex flex-col items-center gap-1 py-2 px-1 rounded-lg border text-xs font-semibold transition-all ${
                hidden
                  ? 'border-red-400 bg-red-50 text-red-500'
                  : 'border-border bg-card text-muted-foreground hover:border-primary/50'
              }`}
            >
              <Icon className="w-4 h-4" />
              {label}
              <span className="text-[10px] font-medium">{hidden ? 'מוסתר' : 'מוצג'}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

async function resolveProductsFromIds(ids) {
  if (!ids || ids.length === 0) return [];
  const { base44: sdk } = await import('@/api/base44Client');
  const all = await sdk.entities.Product.list('-created_date', 200);
  return ids.map(id => all.find(p => p.id === id)).filter(Boolean).map(p => ({
    id: p.id,
    name: p.name,
    desc: p.description || '',
    price: String(p.price || 0),
    original_price: p.original_price ? String(p.original_price) : '',
    image: p.image || '',
    badge: p.badge || '',
    category: p.category || '',
    stock: p.stock !== undefined ? p.stock : '',
  }));
}

export function BlockContentEditor({ block, onChange, onClose }) {
  const [data, setData] = useState({ ...block });
  const [selectedProductIds, setSelectedProductIds] = useState(block._product_ids || []);

  const update = (key, val) => setData(d => ({ ...d, [key]: val }));

  const save = async () => {
    let finalData = { ...data };
    if (block.type === 'ecommerce' && selectedProductIds.length > 0) {
      const resolved = await resolveProductsFromIds(selectedProductIds);
      finalData = { ...finalData, products: resolved, _product_ids: selectedProductIds };
    }
    onChange(finalData);
    onClose();
  };

  const blockTypeName = {
    about: 'אודות', hero: 'Hero', features: 'יתרונות', testimonials: 'המלצות',
    contact: 'צור קשר', pricing: 'תמחור', stats: 'סטטיסטיקות', faq: 'שאלות נפוצות',
    team: 'צוות', cta: 'קריאה לפעולה', gallery: 'גלריה', steps: 'שלבים',
    logo_bar: 'לוגואים', video: 'וידאו',
  }[block.type] || block.type;

  return (
    <div className="fixed inset-y-0 left-0 w-[340px] bg-card border-r border-border shadow-2xl z-50 flex flex-col" dir="rtl">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-border shrink-0 bg-muted/30">
        <div>
          <h3 className="font-bold text-sm text-foreground">עריכת בלוק</h3>
          <p className="text-xs text-muted-foreground mt-0.5">{blockTypeName}</p>
        </div>
        <button onClick={onClose} className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors">
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Fields */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
        {/* Device visibility — always shown at top */}
        <DeviceVisibilityEditor
          value={data.hide_on || []}
          onChange={v => update('hide_on', v)}
        />

        <div className="border-t border-border pt-3" />

        {/* Navbar-specific settings */}
        {block.type === 'navbar' && (
          <>
            <NavbarSettings data={data} update={update} />
            <div className="border-t border-border pt-3" />
          </>
        )}

        {/* Button animation selector — shown for blocks with CTAs */}
        {['hero', 'cta', 'pricing', 'contact', 'features', 'about', 'navbar', 'blog'].includes(block.type) && (
          <>
            <ButtonAnimationSelector
              value={data.button_animation || 'none'}
              onChange={v => update('button_animation', v)}
            />
            <div className="border-t border-border pt-3" />
          </>
        )}

        {/* Per-block typography override — shown for all content blocks */}
        {!['navbar', 'footer'].includes(block.type) && (
          <>
            <BlockTypographyEditor
              value={data.typography || {}}
              onChange={v => update('typography', v)}
            />
            <div className="border-t border-border pt-3" />
          </>
        )}

        {/* Hover Glow selector — shown for blocks with cards */}
        {['features', 'testimonials', 'pricing', 'team', 'stats', 'blog', 'gallery', 'faq', 'steps', 'logo_bar', 'ecommerce', 'video'].includes(block.type) && (
          <>
            <HoverGlowSelector
              enabled={data.enable_hover_glow}
              color={data.hover_glow_color}
              onToggle={v => update('enable_hover_glow', v)}
              onColorChange={v => update('hover_glow_color', v)}
            />
            <div className="border-t border-border pt-3" />
          </>
        )}

        {/* Ecommerce: product picker from store */}
        {block.type === 'ecommerce' && (
          <div className="space-y-3">
            <div>
              <Label className="text-xs font-semibold text-muted-foreground mb-1 block">בחר מוצרים מהחנות</Label>
              <p className="text-[10px] text-muted-foreground mb-2">מוצרים שתבחר יסנכרנו אוטומטית עם נתוני המערכת</p>
              <ProductPickerPanel
                selectedIds={selectedProductIds}
                onSelect={setSelectedProductIds}
              />
            </div>
            {selectedProductIds.length === 0 && (
              <p className="text-[10px] text-amber-600 bg-amber-50 border border-amber-200 rounded-lg px-2.5 py-2">
                לא נבחרו מוצרים — ניתן גם לערוך מוצרים ידנית למטה
              </p>
            )}
            <div className="border-t border-border pt-3" />
          </div>
        )}

        {Object.entries(data).map(([key, val]) => {
          if (SKIP_FIELDS.has(key)) return null;
          if (key === '_product_ids') return null;

          // Pricing plans — specialized editor
          if (block.type === 'pricing' && key === 'plans' && Array.isArray(val)) {
            return (
              <PricingPlansEditor
                key={key}
                plans={val}
                onChange={v => update(key, v)}
              />
            );
          }

          // Array of objects
          if (Array.isArray(val) && (val.length === 0 || typeof val[0] === 'object')) {
            const defItem = DEFAULT_ITEMS[key] || DEFAULT_ITEMS.items;
            return (
              <ArrayEditor
                key={key}
                fieldKey={key}
                items={val}
                onChange={v => update(key, v)}
                defaultItem={defItem}
              />
            );
          }

          // String or number
          if (typeof val === 'string' || typeof val === 'number') {
            const isHeadingField = ['title', 'subtitle', 'heading', 'subheading'].includes(key);
            return (
              <div key={key}>
                <StrField
                  fieldKey={key}
                  value={val}
                  onChange={v => update(key, v)}
                />
                {isHeadingField && (
                  <HeadingTagSelector
                    value={(data.heading_tags || {})[key] || ''}
                    onChange={tag => update('heading_tags', { ...(data.heading_tags || {}), [key]: tag })}
                  />
                )}
              </div>
            );
          }

          return null;
        })}
      </div>

      {/* Footer */}
      <div className="px-4 py-3 border-t border-border shrink-0 flex gap-2">
        <Button onClick={save} size="sm" className="flex-1">שמור שינויים</Button>
        <Button onClick={onClose} variant="outline" size="sm">ביטול</Button>
      </div>
    </div>
  );
}