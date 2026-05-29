import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { base44 } from '@/api/base44Client';
import FormRenderer from '@/components/forms/FormRenderer';
import PageNotFound from '@/lib/PageNotFound';

export default function PublicForm() {
  const { slug } = useParams();
  const [form, setForm] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const results = await base44.entities.Form.filter({ slug });
      const f = results?.[0];
      if (f && f.status === 'published') {
        setForm(f);
        // Inject custom head HTML
        if (f.design?.custom_html_head) {
          const div = document.createElement('div');
          div.innerHTML = f.design.custom_html_head;
          Array.from(div.childNodes).forEach(n => document.head.appendChild(n));
        }
        // Track view
        try {
          await base44.entities.Form.update(f.id, { views: (f.views || 0) + 1 });
        } catch {}
      }
      setLoading(false);
    })();
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="w-10 h-10 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
      </div>
    );
  }

  if (!form) return <PageNotFound />;

  return (
    <div
      style={{
        minHeight: '100vh',
        background: form.design?.background_color || '#f8fafc',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '40px 16px',
      }}
      dir="rtl"
    >
      <div style={{ width: '100%', maxWidth: 640 }}>
        <FormRenderer form={form} />
      </div>
    </div>
  );
}