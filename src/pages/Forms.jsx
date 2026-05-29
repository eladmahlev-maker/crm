import { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { Button } from '@/components/ui/button';
import { Plus, FileText, Edit, Trash2, Eye, BarChart3, Copy, ExternalLink, ClipboardList, HelpCircle } from 'lucide-react';
// PageHeader props: { title, subtitle, actions } — no icon
import { Badge } from '@/components/ui/badge';
import PageHeader from '@/components/shared/PageHeader';
import DeleteConfirmDialog from '@/components/shared/DeleteConfirmDialog';
import FormBuilder from '@/components/forms/FormBuilder';
import FormSubmissionsDialog from '@/components/forms/FormSubmissionsDialog';

const FORM_TYPE_META = {
  form:   { label: 'טופס',   icon: FileText,     color: 'bg-indigo-100 text-indigo-600' },
  survey: { label: 'סקר',    icon: ClipboardList, color: 'bg-emerald-100 text-emerald-600' },
  quiz:   { label: 'שאלון',  icon: HelpCircle,   color: 'bg-amber-100 text-amber-600' },
};

const slugify = (s) =>
  (s || 'form')
    .toLowerCase()
    .replace(/[^\w\u0590-\u05FF\s-]/g, '')
    .replace(/\s+/g, '-')
    .slice(0, 50) + '-' + Math.random().toString(36).slice(2, 6);

export default function FormsPage() {
  const [forms, setForms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingForm, setEditingForm] = useState(null);
  const [viewingSubmissions, setViewingSubmissions] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const load = async () => {
    setLoading(true);
    const data = await base44.entities.Form.list('-created_date', 100);
    setForms(data);
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const createForm = async (type = 'form') => {
    const typeLabel = FORM_TYPE_META[type].label;
    const created = await base44.entities.Form.create({
      name: `${typeLabel} חדש`,
      form_type: type,
      status: 'draft',
      slug: slugify(`${typeLabel}-${Date.now()}`),
      pages: [{ id: 'p_' + Date.now(), name: 'עמוד 1', description: '', fields: [] }],
      design: { primary_color: '#6366f1', background_color: '#ffffff', font_family: 'Heebo' },
      submission_settings: { success_message: 'תודה! קיבלנו את פנייתך', save_as_lead: type === 'form' },
    });
    setEditingForm(created);
  };

  const saveForm = async (data) => {
    if (data.id) {
      await base44.entities.Form.update(data.id, data);
    } else {
      const created = await base44.entities.Form.create(data);
      setEditingForm(created);
    }
    await load();
  };

  const deleteForm = async (id) => {
    await base44.entities.Form.delete(id);
    setDeleteTarget(null);
    await load();
  };

  const duplicate = async (form) => {
    const { id, created_date, updated_date, created_by, ...rest } = form;
    await base44.entities.Form.create({
      ...rest,
      name: `${form.name} (עותק)`,
      slug: slugify(form.name),
      status: 'draft',
      submissions_count: 0,
      views: 0,
    });
    await load();
  };

  const togglePublish = async (form) => {
    await base44.entities.Form.update(form.id, {
      status: form.status === 'published' ? 'draft' : 'published',
    });
    await load();
  };

  const copyPublicLink = (form) => {
    const url = `${window.location.origin}/form/${form.slug}`;
    navigator.clipboard.writeText(url);
  };

  if (editingForm) {
    return (
      <FormBuilder
        form={editingForm}
        onSave={saveForm}
        onClose={() => { setEditingForm(null); load(); }}
      />
    );
  }

  return (
    <div className="p-6 max-w-7xl mx-auto" dir="rtl">
      <PageHeader
        title="טפסים, סקרים ושאלונים"
        subtitle="צור ונהל טפסים מותאמים אישית עם לוגיקה מותנית ועיצוב חופשי"
        actions={
          <div className="flex gap-2">
            <Button onClick={() => createForm('form')} variant="outline" size="sm">
              <FileText className="w-4 h-4 ml-1" /> טופס חדש
            </Button>
            <Button onClick={() => createForm('survey')} variant="outline" size="sm">
              <ClipboardList className="w-4 h-4 ml-1" /> סקר חדש
            </Button>
            <Button onClick={() => createForm('quiz')} size="sm">
              <HelpCircle className="w-4 h-4 ml-1" /> שאלון חדש
            </Button>
          </div>
        }
      />

      {loading ? (
        <div className="py-12 text-center text-muted-foreground">טוען...</div>
      ) : forms.length === 0 ? (
        <div className="bg-card border-2 border-dashed rounded-2xl p-16 text-center">
          <FileText className="w-16 h-16 mx-auto text-muted-foreground mb-3" />
          <h3 className="text-lg font-bold mb-1">אין עדיין טפסים</h3>
          <p className="text-sm text-muted-foreground mb-4">צור את הטופס הראשון שלך כדי להתחיל לאסוף נתונים</p>
          <Button onClick={() => createForm('form')}>
            <Plus className="w-4 h-4 ml-1" /> צור טופס ראשון
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {forms.map(form => {
            const meta = FORM_TYPE_META[form.form_type || 'form'];
            const Icon = meta.icon;
            const totalFields = (form.pages || []).reduce((sum, p) => sum + (p.fields?.length || 0), 0);
            return (
              <div key={form.id} className="bg-card border rounded-2xl overflow-hidden hover:shadow-card-hover transition-all">
                <div className="p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${meta.color}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <Badge variant={form.status === 'published' ? 'default' : 'secondary'}>
                      {form.status === 'published' ? 'מפורסם' : 'טיוטה'}
                    </Badge>
                  </div>
                  <h3 className="font-bold text-base mb-1 truncate">{form.name}</h3>
                  <div className="flex items-center gap-3 text-xs text-muted-foreground">
                    <span>{totalFields} שדות</span>
                    <span>•</span>
                    <span>{form.submissions_count || 0} שליחות</span>
                  </div>
                </div>

                <div className="border-t bg-muted/30 px-2 py-2 flex items-center gap-0.5 flex-wrap">
                  <Button variant="ghost" size="sm" onClick={() => setEditingForm(form)} className="h-8 px-2">
                    <Edit className="w-3.5 h-3.5 ml-1" /> ערוך
                  </Button>
                  <Button variant="ghost" size="sm" onClick={() => setViewingSubmissions(form)} className="h-8 px-2">
                    <BarChart3 className="w-3.5 h-3.5 ml-1" /> שליחות
                  </Button>
                  <Button variant="ghost" size="sm" onClick={() => togglePublish(form)} className="h-8 px-2">
                    <Eye className="w-3.5 h-3.5 ml-1" />
                    {form.status === 'published' ? 'בטל פרסום' : 'פרסם'}
                  </Button>
                  {form.status === 'published' && (
                    <>
                      <Button variant="ghost" size="sm" onClick={() => copyPublicLink(form)} className="h-8 px-2" title="העתק קישור">
                        <Copy className="w-3.5 h-3.5" />
                      </Button>
                      <a href={`/form/${form.slug}`} target="_blank" rel="noopener" className="inline-flex items-center justify-center h-8 px-2 text-xs hover:bg-muted rounded-md">
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </>
                  )}
                  <Button variant="ghost" size="sm" onClick={() => duplicate(form)} className="h-8 px-2 mr-auto" title="שכפל">
                    <Copy className="w-3.5 h-3.5" />
                  </Button>
                  <Button variant="ghost" size="sm" onClick={() => setDeleteTarget(form)} className="h-8 px-2 text-red-500">
                    <Trash2 className="w-3.5 h-3.5" />
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <DeleteConfirmDialog
        open={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => deleteForm(deleteTarget.id)}
        itemName={deleteTarget?.name || ''}
        itemType="טופס"
      />

      {viewingSubmissions && (
        <FormSubmissionsDialog
          form={viewingSubmissions}
          open={!!viewingSubmissions}
          onClose={() => setViewingSubmissions(null)}
        />
      )}
    </div>
  );
}