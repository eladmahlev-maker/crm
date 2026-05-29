import { useState, useMemo } from 'react';
import { base44 } from '@/api/base44Client';
import { evaluateCondition } from '@/lib/formFieldTypes';
import { Star, Upload, Loader2, CheckCircle2 } from 'lucide-react';

// Self-contained, embeddable form renderer.
// Used inside the builder preview, on public landing pages and websites.
export default function FormRenderer({ form, onSubmitSuccess }) {
  const [values, setValues] = useState({});
  const [errors, setErrors] = useState({});
  const [pageIdx, setPageIdx] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [uploading, setUploading] = useState({});

  const pages = form?.pages?.length ? form.pages : [{ id: 'p1', name: '', fields: [] }];
  const currentPage = pages[pageIdx] || pages[0];
  const design = form?.design || {};
  const settings = form?.submission_settings || {};

  const primary = design.primary_color || '#6366f1';
  const bg = design.background_color || '#ffffff';
  const font = design.font_family || 'Heebo';

  const setVal = (id, v) => {
    setValues(prev => ({ ...prev, [id]: v }));
    if (errors[id]) setErrors(prev => ({ ...prev, [id]: null }));
  };

  // Resolve visible fields with conditional logic
  const visibleFields = useMemo(() =>
    (currentPage.fields || []).filter(f => evaluateCondition(f.conditional_logic, values)),
    [currentPage, values]
  );

  const validatePage = () => {
    const newErrors = {};
    visibleFields.forEach(f => {
      const v = values[f.id];
      if (f.required && (v === undefined || v === '' || v === null || (Array.isArray(v) && v.length === 0))) {
        newErrors[f.id] = 'שדה חובה';
      }
      if (v && f.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) {
        newErrors[f.id] = 'כתובת אימייל לא תקינה';
      }
    });
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (!validatePage()) return;
    if (pageIdx < pages.length - 1) setPageIdx(pageIdx + 1);
    else handleSubmit();
  };

  const handleSubmit = async () => {
    setSubmitting(true);
    try {
      const res = await base44.functions.invoke('submitForm', {
        form_id: form.id,
        submitted_data: values,
        referrer: typeof window !== 'undefined' ? document.referrer : '',
      });
      if (res?.data?.success) {
        setSubmitted(true);
        if (settings.redirect_url) {
          setTimeout(() => { window.location.href = settings.redirect_url; }, 1500);
        }
        onSubmitSuccess?.(res.data);
      }
    } catch (err) {
      console.error('Form submission failed:', err);
      setErrors({ _form: 'אירעה שגיאה בשליחה. נסה שוב.' });
    }
    setSubmitting(false);
  };

  const handleFileUpload = async (fieldId, file) => {
    if (!file) return;
    setUploading(prev => ({ ...prev, [fieldId]: true }));
    try {
      const { file_url } = await base44.integrations.Core.UploadFile({ file });
      setVal(fieldId, file_url);
    } catch (err) {
      setErrors(prev => ({ ...prev, [fieldId]: 'העלאת הקובץ נכשלה' }));
    }
    setUploading(prev => ({ ...prev, [fieldId]: false }));
  };

  if (submitted) {
    return (
      <div style={{ background: bg, fontFamily: `'${font}', sans-serif`, padding: 48, borderRadius: 16, textAlign: 'center' }}>
        <CheckCircle2 className="w-16 h-16 mx-auto mb-4" style={{ color: primary }} />
        <h3 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: 8 }}>
          {settings.success_message || 'תודה! הטופס נשלח בהצלחה.'}
        </h3>
        {settings.redirect_url && <p style={{ color: '#64748b' }}>מעביר אותך...</p>}
      </div>
    );
  }

  return (
    <div style={{ background: bg, fontFamily: `'${font}', sans-serif`, padding: 32, borderRadius: 16 }} dir="rtl">
      {design.custom_css && <style dangerouslySetInnerHTML={{ __html: design.custom_css }} />}

      {/* Multi-page progress */}
      {pages.length > 1 && (
        <div style={{ marginBottom: 24 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8, fontSize: 13, color: '#64748b' }}>
            <span>עמוד {pageIdx + 1} מתוך {pages.length}</span>
            <span>{Math.round(((pageIdx + 1) / pages.length) * 100)}%</span>
          </div>
          <div style={{ height: 6, background: '#f1f5f9', borderRadius: 100, overflow: 'hidden' }}>
            <div style={{ height: '100%', width: `${((pageIdx + 1) / pages.length) * 100}%`, background: primary, transition: 'width 0.3s' }} />
          </div>
        </div>
      )}

      {currentPage.name && <h2 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: 4 }}>{currentPage.name}</h2>}
      {currentPage.description && <p style={{ color: '#64748b', marginBottom: 20, fontSize: 14 }}>{currentPage.description}</p>}

      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {visibleFields.map(field => (
          <FieldRenderer
            key={field.id}
            field={field}
            value={values[field.id]}
            error={errors[field.id]}
            uploading={uploading[field.id]}
            onChange={v => setVal(field.id, v)}
            onFileUpload={file => handleFileUpload(field.id, file)}
            primary={primary}
          />
        ))}
      </div>

      {errors._form && (
        <div style={{ marginTop: 12, padding: 10, background: '#fef2f2', color: '#dc2626', borderRadius: 8, fontSize: 13 }}>
          {errors._form}
        </div>
      )}

      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, marginTop: 24 }}>
        {pageIdx > 0 ? (
          <button
            type="button"
            onClick={() => setPageIdx(pageIdx - 1)}
            style={{ padding: '10px 20px', background: 'transparent', border: `1px solid ${primary}`, color: primary, borderRadius: 10, fontWeight: 600, cursor: 'pointer' }}
          >
            הקודם
          </button>
        ) : <span />}
        <button
          type="button"
          onClick={handleNext}
          disabled={submitting}
          style={{
            padding: '12px 28px',
            background: primary,
            color: '#fff',
            border: 'none',
            borderRadius: 10,
            fontWeight: 700,
            fontSize: 15,
            cursor: submitting ? 'wait' : 'pointer',
            opacity: submitting ? 0.7 : 1,
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
          }}
        >
          {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
          {pageIdx < pages.length - 1 ? 'הבא' : (design.button_text || 'שלח')}
        </button>
      </div>

      {design.custom_html_body && <div dangerouslySetInnerHTML={{ __html: design.custom_html_body }} />}
    </div>
  );
}

function FieldRenderer({ field, value, error, uploading, onChange, onFileUpload, primary }) {
  const baseInput = {
    width: '100%',
    padding: '10px 14px',
    border: `1px solid ${error ? '#dc2626' : '#e2e8f0'}`,
    borderRadius: 10,
    fontSize: 14,
    fontFamily: 'inherit',
    background: '#fff',
    outline: 'none',
  };

  const labelEl = (
    <label style={{ display: 'block', fontSize: 14, fontWeight: 600, marginBottom: 6, color: '#0f172a' }}>
      {field.label} {field.required && <span style={{ color: '#dc2626' }}>*</span>}
    </label>
  );

  const errorEl = error && <div style={{ fontSize: 12, color: '#dc2626', marginTop: 4 }}>{error}</div>;

  const t = field.type;

  if (t === 'textarea') {
    return <div>{labelEl}<textarea value={value || ''} placeholder={field.placeholder} onChange={e => onChange(e.target.value)} style={{ ...baseInput, minHeight: 90, resize: 'vertical' }} />{errorEl}</div>;
  }

  if (t === 'select') {
    return (
      <div>{labelEl}
        <select value={value || ''} onChange={e => onChange(e.target.value)} style={baseInput}>
          <option value="">{field.placeholder || 'בחר...'}</option>
          {(field.options || []).map((o, i) => <option key={i} value={o}>{o}</option>)}
        </select>
        {errorEl}
      </div>
    );
  }

  if (t === 'radio') {
    return (
      <div>{labelEl}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {(field.options || []).map((o, i) => (
            <label key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer', fontSize: 14 }}>
              <input type="radio" name={field.id} checked={value === o} onChange={() => onChange(o)} style={{ accentColor: primary }} />
              {o}
            </label>
          ))}
        </div>
        {errorEl}
      </div>
    );
  }

  if (t === 'checkbox') {
    const arr = Array.isArray(value) ? value : [];
    const toggle = (o) => onChange(arr.includes(o) ? arr.filter(x => x !== o) : [...arr, o]);
    return (
      <div>{labelEl}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {(field.options || []).map((o, i) => (
            <label key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer', fontSize: 14 }}>
              <input type="checkbox" checked={arr.includes(o)} onChange={() => toggle(o)} style={{ accentColor: primary }} />
              {o}
            </label>
          ))}
        </div>
        {errorEl}
      </div>
    );
  }

  if (t === 'rating') {
    const max = field.max_rating || 5;
    const current = Number(value) || 0;
    return (
      <div>{labelEl}
        <div style={{ display: 'flex', gap: 4 }}>
          {Array.from({ length: max }).map((_, i) => (
            <button key={i} type="button" onClick={() => onChange(i + 1)} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 2 }}>
              <Star className="w-7 h-7" style={{ color: i < current ? primary : '#cbd5e1', fill: i < current ? primary : 'none' }} />
            </button>
          ))}
        </div>
        {errorEl}
      </div>
    );
  }

  if (t === 'file') {
    return (
      <div>{labelEl}
        <label style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, padding: 24, border: `2px dashed ${error ? '#dc2626' : '#cbd5e1'}`, borderRadius: 10, cursor: 'pointer', background: '#f8fafc' }}>
          {uploading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Upload className="w-5 h-5" style={{ color: primary }} />}
          <span style={{ fontSize: 13, color: '#64748b' }}>
            {value ? 'קובץ הועלה ✓' : uploading ? 'מעלה...' : 'לחץ להעלאת קובץ'}
          </span>
          <input type="file" accept={field.accept} onChange={e => onFileUpload(e.target.files?.[0])} style={{ display: 'none' }} />
        </label>
        {errorEl}
      </div>
    );
  }

  // Default: text, email, phone, number, url, date
  const inputType = { email: 'email', phone: 'tel', number: 'number', url: 'url', date: 'date' }[t] || 'text';
  return (
    <div>{labelEl}
      <input
        type={inputType}
        value={value || ''}
        placeholder={field.placeholder}
        onChange={e => onChange(e.target.value)}
        style={baseInput}
      />
      {errorEl}
    </div>
  );
}