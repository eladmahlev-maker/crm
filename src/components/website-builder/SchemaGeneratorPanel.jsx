import { useState } from 'react';
import { base44 } from '@/api/base44Client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Code, Copy, Check, Sparkles } from 'lucide-react';

const SCHEMA_TYPES = [
  { id: 'LocalBusiness', label: 'עסק מקומי' },
  { id: 'ProfessionalService', label: 'שירות מקצועי' },
  { id: 'Electrician', label: 'חשמלאי' },
  { id: 'Plumber', label: 'אינסטלטור' },
  { id: 'Lawyer', label: 'עורך דין' },
  { id: 'Doctor', label: 'רופא / רפואה' },
  { id: 'Restaurant', label: 'מסעדה' },
  { id: 'Store', label: 'חנות' },
  { id: 'WebPage', label: 'דף אינטרנט' },
  { id: 'FAQPage', label: 'שאלות נפוצות' },
  { id: 'Article', label: 'מאמר / בלוג' },
];

export default function SchemaGeneratorPanel({ website, pages }) {
  const [schemaType, setSchemaType] = useState('LocalBusiness');
  const [fields, setFields] = useState({
    name: website?.name || '',
    description: '',
    phone: '',
    address: '',
    city: '',
    url: website?.domain ? `https://${website.domain}` : '',
    priceRange: '',
    image: website?.logo_url || '',
  });
  const [schema, setSchema] = useState('');
  const [copied, setCopied] = useState(false);
  const [generating, setGenerating] = useState(false);

  const generate = async () => {
    setGenerating(true);
    const base = {
      '@context': 'https://schema.org',
      '@type': schemaType,
      name: fields.name,
      description: fields.description,
      url: fields.url,
      telephone: fields.phone,
      image: fields.image || undefined,
      address: fields.address ? {
        '@type': 'PostalAddress',
        streetAddress: fields.address,
        addressLocality: fields.city,
        addressCountry: 'IL',
      } : undefined,
      priceRange: fields.priceRange || undefined,
    };

    // Clean undefined
    const clean = JSON.parse(JSON.stringify(base));
    setSchema(JSON.stringify(clean, null, 2));
    setGenerating(false);
  };

  const generateFAQ = () => {
    const faqBlocks = (pages || []).flatMap(p =>
      (p.blocks || []).filter(b => b.type === 'faq').flatMap(b =>
        (b.items || []).map(item => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: { '@type': 'Answer', text: item.a },
        }))
      )
    );
    const faqSchema = {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqBlocks.length > 0 ? faqBlocks : [
        { '@type': 'Question', name: 'שאלה לדוגמה?', acceptedAnswer: { '@type': 'Answer', text: 'תשובה לדוגמה.' } }
      ]
    };
    setSchema(JSON.stringify(faqSchema, null, 2));
    setSchemaType('FAQPage');
  };

  const copy = () => {
    navigator.clipboard.writeText(`<script type="application/ld+json">\n${schema}\n</script>`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex flex-col h-full overflow-y-auto" dir="rtl">
      <div className="p-3 space-y-3">

        {/* Schema type */}
        <div>
          <Label className="text-xs text-gray-400 mb-1 block">סוג Schema</Label>
          <div className="grid grid-cols-2 gap-1">
            {SCHEMA_TYPES.map(t => (
              <button
                key={t.id}
                onClick={() => setSchemaType(t.id)}
                className={`text-xs py-1.5 px-2 rounded-lg border transition-all text-right ${
                  schemaType === t.id
                    ? 'border-indigo-500 bg-indigo-500/20 text-indigo-300'
                    : 'border-gray-700 text-gray-500 hover:border-gray-500 hover:text-gray-300'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {/* Fields */}
        {[
          { key: 'name', label: 'שם העסק', placeholder: 'חשמלאי מקצועי' },
          { key: 'description', label: 'תיאור קצר', placeholder: 'שירותי חשמל מקצועיים...' },
          { key: 'phone', label: 'טלפון', placeholder: '050-0000000' },
          { key: 'address', label: 'כתובת', placeholder: 'רחוב הרצל 1' },
          { key: 'city', label: 'עיר', placeholder: 'תל אביב' },
          { key: 'url', label: 'URL האתר', placeholder: 'https://example.com' },
          { key: 'priceRange', label: 'טווח מחירים', placeholder: '₪₪' },
        ].map(f => (
          <div key={f.key}>
            <Label className="text-xs text-gray-400 mb-1 block">{f.label}</Label>
            <Input
              value={fields[f.key]}
              onChange={e => setFields(prev => ({ ...prev, [f.key]: e.target.value }))}
              placeholder={f.placeholder}
              className="h-7 text-xs bg-gray-800 border-gray-700 text-white placeholder:text-gray-600"
            />
          </div>
        ))}

        <div className="flex gap-2">
          <Button onClick={generate} disabled={generating} size="sm" className="flex-1 h-8 text-xs gap-1" style={{ background: 'linear-gradient(135deg,#6366f1,#a855f7)' }}>
            <Code className="w-3.5 h-3.5" />
            {generating ? 'מייצר...' : 'צור Schema'}
          </Button>
          <Button onClick={generateFAQ} variant="outline" size="sm" className="h-8 text-xs border-gray-700 text-gray-400 hover:text-white gap-1">
            <Sparkles className="w-3.5 h-3.5" />
            FAQ
          </Button>
        </div>

        {/* Output */}
        {schema && (
          <div className="relative">
            <div className="flex items-center justify-between mb-1">
              <Label className="text-xs text-gray-400">קוד Schema (להדבקה ב-&lt;head&gt;)</Label>
              <button onClick={copy} className="flex items-center gap-1 text-xs text-indigo-400 hover:text-indigo-300 transition-colors">
                {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                {copied ? 'הועתק!' : 'העתק'}
              </button>
            </div>
            <pre className="bg-gray-950 border border-gray-700 rounded-xl p-3 text-[10px] text-green-400 overflow-x-auto whitespace-pre-wrap font-mono">
              {`<script type="application/ld+json">\n${schema}\n</script>`}
            </pre>
          </div>
        )}
      </div>
    </div>
  );
}