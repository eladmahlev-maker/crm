import { useState } from 'react';
import { base44 } from '@/api/base44Client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { MapPin, Plus, Sparkles, X, Loader2, Check } from 'lucide-react';

const ISRAELI_CITIES = [
  'תל אביב', 'ירושלים', 'חיפה', 'ראשון לציון', 'פתח תקווה', 'אשדוד',
  'נתניה', 'באר שבע', 'בני ברק', 'הוד השרון', 'רמת גן', 'חולון',
  'בת ים', 'מודיעין', 'כפר סבא', 'הרצליה', 'רחובות', 'רעננה',
  'לוד', 'רמלה', 'אשקלון', 'נס ציונה', 'גבעתיים', 'קריית גת',
  'אילת', 'טבריה', 'נהריה', 'עפולה', 'ראש העין', 'כרמיאל',
];

export default function CityPagesPanel({ websiteId, website, pages, setPages, onSelectPage }) {
  const [service, setService] = useState('');
  const [selectedCities, setSelectedCities] = useState([]);
  const [customCity, setCustomCity] = useState('');
  const [generating, setGenerating] = useState(false);
  const [generatedPages, setGeneratedPages] = useState([]);
  const [progress, setProgress] = useState('');

  const toggleCity = (city) => {
    setSelectedCities(prev =>
      prev.includes(city) ? prev.filter(c => c !== city) : [...prev, city]
    );
  };

  const addCustomCity = () => {
    const c = customCity.trim();
    if (c && !selectedCities.includes(c)) {
      setSelectedCities(prev => [...prev, c]);
    }
    setCustomCity('');
  };

  const generatePages = async () => {
    if (!service || selectedCities.length === 0) return;
    setGenerating(true);
    setGeneratedPages([]);
    const design = website?.global_design || {};
    const created = [];

    for (let i = 0; i < selectedCities.length; i++) {
      const city = selectedCities[i];
      setProgress(`יוצר דף עבור ${city}... (${i + 1}/${selectedCities.length})`);

      // Use AI to generate city-specific content
      const aiResult = await base44.integrations.Core.InvokeLLM({
        prompt: `אתה כותב תוכן לדף נחיתה בעברית עבור עסק ישראלי.
שם האתר: ${website?.name || 'עסק'}
שירות: ${service}
עיר: ${city}

צור תוכן JSON עבור דף ממוקד עיר. חשוב: כלול את שם העיר בצורה טבעית בתוכן.

החזר JSON בלבד עם המבנה:
{
  "hero_title": "כותרת ראשית עם ${service} ב${city}",
  "hero_subtitle": "תת-כותרת שמדגישה שירות מקומי ב${city}",
  "why_us": ["יתרון 1 מקומי", "יתרון 2", "יתרון 3"],
  "faq": [
    {"q": "שאלה על ${service} ב${city}?", "a": "תשובה מפורטת"},
    {"q": "שאלה 2?", "a": "תשובה 2"}
  ],
  "cta": "טקסט כפתור קריאה לפעולה",
  "meta_title": "כותרת SEO (עד 60 תווים)",
  "meta_description": "תיאור SEO (עד 160 תווים)"
}`,
        response_json_schema: {
          type: 'object',
          properties: {
            hero_title: { type: 'string' },
            hero_subtitle: { type: 'string' },
            why_us: { type: 'array', items: { type: 'string' } },
            faq: { type: 'array', items: { type: 'object', properties: { q: { type: 'string' }, a: { type: 'string' } } } },
            cta: { type: 'string' },
            meta_title: { type: 'string' },
            meta_description: { type: 'string' },
          }
        }
      });

      const ai = aiResult;
      const slug = `${service.replace(/\s+/g, '-')}-${city}`.replace(/[^\u0590-\u05FFa-zA-Z0-9-]/g, '').toLowerCase() + '-' + Date.now();

      const blocks = [
        {
          id: `hero_${Date.now()}_${i}`,
          type: 'hero',
          variant: 'centered',
          title: ai.hero_title || `${service} ב${city}`,
          subtitle: ai.hero_subtitle || `שירות מקצועי ב${city} עם ניסיון רב שנים`,
          cta_primary: ai.cta || 'צור קשר עכשיו',
          cta_secondary: '',
          badge: city,
          bg_style: 'gradient',
        },
        {
          id: `features_${Date.now()}_${i}`,
          type: 'features',
          variant: 'grid',
          title: `למה לבחור בנו ב${city}?`,
          items: (ai.why_us || []).map((t, idx) => ({ icon: ['✅', '⚡', '🎯', '🏆'][idx] || '✓', title: t, desc: '' })),
        },
        {
          id: `faq_${Date.now()}_${i}`,
          type: 'faq',
          variant: 'accordion',
          title: `שאלות נפוצות - ${service} ב${city}`,
          items: ai.faq || [],
        },
        {
          id: `contact_${Date.now()}_${i}`,
          type: 'contact',
          variant: 'lead',
          title: `צור קשר - ${service} ב${city}`,
          subtitle: `נשמח לשרת אותך ב${city} ובסביבה`,
          fields: ['name', 'phone'],
          cta: ai.cta || 'קבל הצעת מחיר',
        },
      ];

      const newPage = await base44.entities.Page.create({
        website_id: websiteId,
        title: `${service} ב${city}`,
        slug,
        page_type: 'landing',
        headline: ai.meta_title || `${service} ב${city} | ${website?.name || ''}`,
        meta_description: ai.meta_description || '',
        blocks,
        order: (pages?.length || 0) + i,
        is_published: true,
        show_in_nav: false,
      });

      created.push(newPage);
      setPages(prev => [...prev, newPage]);
    }

    setGeneratedPages(created);
    setProgress('');
    setGenerating(false);
  };

  return (
    <div className="flex flex-col h-full overflow-y-auto" dir="rtl">
      <div className="p-3 space-y-3">

        <div className="bg-indigo-500/10 border border-indigo-500/20 rounded-xl p-3">
          <p className="text-xs text-indigo-300 font-semibold mb-1 flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5" /> דפי ערים - City Pages
          </p>
          <p className="text-[11px] text-gray-400">צור דפים ייחודיים ממוקדי עיר עם תוכן AI לשיפור קידום מקומי בגוגל.</p>
        </div>

        {/* Service */}
        <div>
          <Label className="text-xs text-gray-400 mb-1 block">השירות שאתה מציע *</Label>
          <Input
            value={service}
            onChange={e => setService(e.target.value)}
            placeholder="לדוגמה: התקנת שקע תלת פאזי"
            className="h-8 text-xs bg-gray-800 border-gray-700 text-white placeholder:text-gray-600"
          />
        </div>

        {/* City picker */}
        <div>
          <Label className="text-xs text-gray-400 mb-1.5 block">בחר ערים ({selectedCities.length} נבחרו)</Label>
          <div className="flex flex-wrap gap-1.5 max-h-48 overflow-y-auto">
            {ISRAELI_CITIES.map(city => (
              <button
                key={city}
                onClick={() => toggleCity(city)}
                className={`text-[11px] px-2 py-1 rounded-lg border transition-all ${
                  selectedCities.includes(city)
                    ? 'border-indigo-500 bg-indigo-500/25 text-indigo-300'
                    : 'border-gray-700 text-gray-500 hover:border-gray-500 hover:text-gray-300'
                }`}
              >
                {selectedCities.includes(city) && <span className="ml-1">✓</span>}
                {city}
              </button>
            ))}
          </div>
        </div>

        {/* Custom city */}
        <div className="flex gap-1.5">
          <Input
            value={customCity}
            onChange={e => setCustomCity(e.target.value)}
            placeholder="עיר נוספת..."
            className="h-7 text-xs bg-gray-800 border-gray-700 text-white placeholder:text-gray-600 flex-1"
            onKeyDown={e => e.key === 'Enter' && addCustomCity()}
          />
          <Button onClick={addCustomCity} size="sm" variant="outline" className="h-7 text-xs border-gray-700 text-gray-400 px-2">
            <Plus className="w-3 h-3" />
          </Button>
        </div>

        {/* Selected tags */}
        {selectedCities.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {selectedCities.map(c => (
              <span key={c} className="flex items-center gap-1 text-[11px] bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 rounded-full px-2 py-0.5">
                {c}
                <button onClick={() => toggleCity(c)}><X className="w-2.5 h-2.5" /></button>
              </span>
            ))}
          </div>
        )}

        {/* Generate button */}
        <Button
          onClick={generatePages}
          disabled={generating || !service || selectedCities.length === 0}
          size="sm"
          className="w-full h-9 text-xs gap-1.5"
          style={{ background: 'linear-gradient(135deg,#6366f1,#a855f7)' }}
        >
          {generating ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Sparkles className="w-3.5 h-3.5" />}
          {generating ? progress : `צור ${selectedCities.length} דפי ערים עם AI`}
        </Button>

        {/* Results */}
        {generatedPages.length > 0 && (
          <div className="space-y-1.5">
            <p className="text-xs text-emerald-400 font-semibold flex items-center gap-1">
              <Check className="w-3.5 h-3.5" /> נוצרו {generatedPages.length} דפים בהצלחה!
            </p>
            {generatedPages.map(p => (
              <button
                key={p.id}
                onClick={() => onSelectPage && onSelectPage(p)}
                className="w-full text-right text-xs bg-gray-800/60 border border-gray-700 rounded-xl px-3 py-2 text-gray-300 hover:border-indigo-500/50 hover:text-white transition-all"
              >
                <div className="font-semibold">{p.title}</div>
                <div className="text-[10px] text-gray-500 mt-0.5">/{p.slug}</div>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}