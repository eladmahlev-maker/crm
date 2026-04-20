import { useState } from 'react';
import { base44 } from '@/api/base44Client';
import { ChevronLeft, Plus, Trash2, GripVertical, Save, Eye, Upload, ChevronDown, ChevronUp, Video, FileText, Link, Globe, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/components/ui/use-toast';
import DomainManager from '@/components/shared/DomainManager';
import CourseRegistrationBuilder from '@/components/courses/CourseRegistrationBuilder';

const PLATFORM_DOMAIN = 'wiserpage.com';

function CourseDomainPanel({ data, setData }) {
  const [mode, setMode] = useState(data.use_platform_domain !== false ? 'platform' : 'custom');
  const [slug, setSlug] = useState(data.course_slug || '');
  const [saving, setSaving] = useState(false);
  const { toast } = useToast();

  // Auto-generate slug suggestions from title/instructor
  const titleSlug = data.title ? data.title.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '').slice(0, 40) : '';
  const instructorSlug = data.instructor_name ? data.instructor_name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '').slice(0, 30) : '';

  const saveSlug = async () => {
    const clean = slug.toLowerCase().replace(/[^a-z0-9-]/g, '');
    setSaving(true);
    await base44.entities.Course.update(data.id, { course_slug: clean, use_platform_domain: true });
    setData(d => ({ ...d, course_slug: clean, use_platform_domain: true }));
    setSaving(false);
    toast({ title: 'הכתובת עודכנה!' });
  };

  const switchMode = async (m) => {
    setMode(m);
    await base44.entities.Course.update(data.id, { use_platform_domain: m === 'platform' });
    setData(d => ({ ...d, use_platform_domain: m === 'platform' }));
  };

  return (
    <div className="max-w-2xl space-y-5">
      {/* Mode selector */}
      <div>
        <p className="text-sm font-semibold text-foreground mb-3">סוג דומיין</p>
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => switchMode('platform')}
            className={`p-4 rounded-2xl border-2 text-center transition-all ${mode === 'platform' ? 'border-primary bg-primary/8' : 'border-border hover:border-primary/40'}`}
          >
            <Globe className={`w-5 h-5 mx-auto mb-2 ${mode === 'platform' ? 'text-primary' : 'text-muted-foreground'}`} />
            <p className={`text-sm font-bold ${mode === 'platform' ? 'text-primary' : 'text-foreground'}`}>דומיין המערכת</p>
            <p className="text-xs text-muted-foreground mt-0.5">wiserpage.com/קורס-שלך</p>
          </button>
          <button
            onClick={() => switchMode('custom')}
            className={`p-4 rounded-2xl border-2 text-center transition-all ${mode === 'custom' ? 'border-primary bg-primary/8' : 'border-border hover:border-primary/40'}`}
          >
            <Link className={`w-5 h-5 mx-auto mb-2 ${mode === 'custom' ? 'text-primary' : 'text-muted-foreground'}`} />
            <p className={`text-sm font-bold ${mode === 'custom' ? 'text-primary' : 'text-foreground'}`}>דומיין מותאם</p>
            <p className="text-xs text-muted-foreground mt-0.5">mysite.com</p>
          </button>
        </div>
      </div>

      {/* Platform domain */}
      {mode === 'platform' && (
        <div className="space-y-3">
          <Label className="text-sm font-medium block">כתובת הקורס</Label>
          <div className="flex items-center gap-0 border border-border rounded-xl overflow-hidden">
            <span className="bg-muted px-3 py-2 text-sm text-muted-foreground border-l border-border shrink-0 font-mono">{PLATFORM_DOMAIN}/</span>
            <Input
              value={slug}
              onChange={e => setSlug(e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, ''))}
              className="border-0 rounded-none focus-visible:ring-0 h-9 font-mono"
              dir="ltr"
              placeholder="course-name"
            />
          </div>

          {/* Suggestions */}
          <div className="flex flex-wrap gap-2">
            <p className="text-xs text-muted-foreground w-full">הצעות:</p>
            {titleSlug && (
              <button onClick={() => setSlug(titleSlug)} className="text-xs bg-muted hover:bg-muted/70 px-3 py-1 rounded-full border border-border transition-colors font-mono">
                {titleSlug}
              </button>
            )}
            {instructorSlug && (
              <button onClick={() => setSlug(instructorSlug)} className="text-xs bg-muted hover:bg-muted/70 px-3 py-1 rounded-full border border-border transition-colors font-mono">
                {instructorSlug}
              </button>
            )}
            {titleSlug && instructorSlug && (
              <button onClick={() => setSlug(`${instructorSlug}-${titleSlug}`.slice(0, 50))} className="text-xs bg-muted hover:bg-muted/70 px-3 py-1 rounded-full border border-border transition-colors font-mono">
                {`${instructorSlug}-${titleSlug}`.slice(0, 50)}
              </button>
            )}
          </div>

          <Button size="sm" onClick={saveSlug} disabled={saving || !slug.trim()} style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)' }} className="h-8 text-xs w-full">
            {saving ? 'שומר...' : 'עדכן כתובת'}
          </Button>

          {data.course_slug && (
            <div className="flex items-center gap-2 bg-green-50 border border-green-200 rounded-xl px-3 py-2">
              <CheckCircle className="w-3.5 h-3.5 text-green-600 shrink-0" />
              <p className="text-xs text-green-700 font-medium font-mono">{PLATFORM_DOMAIN}/{data.course_slug}</p>
            </div>
          )}
        </div>
      )}

      {/* Custom domain */}
      {mode === 'custom' && (
        <DomainManager
          entityName="Course"
          entityId={data.id}
          currentDomain={data.custom_domain}
          onSaved={(domain) => setData(d => ({ ...d, custom_domain: domain }))}
        />
      )}
    </div>
  );
}

const LESSON_TYPES = [
  { id: 'video', label: 'וידאו', icon: Video },
  { id: 'text', label: 'טקסט', icon: FileText },
  { id: 'link', label: 'קישור', icon: Link },
];

function LessonEditor({ lesson, onChange, onDelete }) {
  const [open, setOpen] = useState(false);
  const TypeIcon = LESSON_TYPES.find(t => t.id === lesson.type)?.icon || Video;

  return (
    <div className="border border-border rounded-xl overflow-hidden bg-card">
      <div className="flex items-center gap-2 px-3 py-2.5">
        <GripVertical className="w-4 h-4 text-muted-foreground/40 cursor-grab flex-shrink-0" />
        <TypeIcon className="w-3.5 h-3.5 text-muted-foreground flex-shrink-0" />
        <span className="flex-1 text-sm font-medium truncate">{lesson.title || 'שיעור ללא שם'}</span>
        <button onClick={() => setOpen(!open)} className="p-1 text-muted-foreground hover:text-foreground transition-colors">
          {open ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>
        <button onClick={onDelete} className="p-1 text-muted-foreground hover:text-red-500 transition-colors">
          <Trash2 className="w-3.5 h-3.5" />
        </button>
      </div>
      {open && (
        <div className="px-3 pb-3 pt-1 border-t border-border space-y-2">
          <div>
            <Label className="text-xs text-muted-foreground mb-1 block">שם השיעור</Label>
            <Input value={lesson.title || ''} onChange={e => onChange({ ...lesson, title: e.target.value })} className="h-8 text-sm" />
          </div>
          <div className="flex gap-2">
            {LESSON_TYPES.map(t => (
              <button
                key={t.id}
                onClick={() => onChange({ ...lesson, type: t.id })}
                className={`flex-1 py-1.5 rounded-lg text-xs font-medium border transition-all flex items-center justify-center gap-1 ${lesson.type === t.id ? 'border-primary bg-primary/10 text-primary' : 'border-border text-muted-foreground hover:border-muted-foreground'}`}
              >
                <t.icon className="w-3 h-3" />{t.label}
              </button>
            ))}
          </div>
          {lesson.type === 'video' && (
            <div>
              <Label className="text-xs text-muted-foreground mb-1 block">קישור וידאו (YouTube/Vimeo)</Label>
              <Input value={lesson.video_url || ''} onChange={e => onChange({ ...lesson, video_url: e.target.value })} placeholder="https://youtube.com/..." className="h-8 text-sm" dir="ltr" />
            </div>
          )}
          {lesson.type === 'link' && (
            <div>
              <Label className="text-xs text-muted-foreground mb-1 block">קישור</Label>
              <Input value={lesson.url || ''} onChange={e => onChange({ ...lesson, url: e.target.value })} placeholder="https://..." className="h-8 text-sm" dir="ltr" />
            </div>
          )}
          <div>
            <Label className="text-xs text-muted-foreground mb-1 block">תיאור (אופציונלי)</Label>
            <Textarea value={lesson.description || ''} onChange={e => onChange({ ...lesson, description: e.target.value })} className="text-xs resize-none h-14" />
          </div>
          <div className="flex items-center gap-3">
            <div className="flex-1">
              <Label className="text-xs text-muted-foreground mb-1 block">משך (דקות)</Label>
              <Input type="number" value={lesson.duration_minutes || ''} onChange={e => onChange({ ...lesson, duration_minutes: e.target.value })} className="h-8 text-sm" placeholder="10" />
            </div>
            <div className="flex items-center gap-2 mt-4">
              <input type="checkbox" id={`free-${lesson.id}`} checked={lesson.is_free || false} onChange={e => onChange({ ...lesson, is_free: e.target.checked })} className="w-3.5 h-3.5" />
              <Label htmlFor={`free-${lesson.id}`} className="text-xs text-muted-foreground cursor-pointer">שיעור חינמי לדוגמה</Label>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function ModuleEditor({ module, onChange, onDelete }) {
  const [open, setOpen] = useState(true);

  const addLesson = () => {
    const newLesson = { id: `lesson_${Date.now()}`, title: '', type: 'video', video_url: '', description: '', duration_minutes: 0, is_free: false };
    onChange({ ...module, lessons: [...(module.lessons || []), newLesson] });
  };

  const updateLesson = (lessonId, updated) => {
    onChange({ ...module, lessons: module.lessons.map(l => l.id === lessonId ? updated : l) });
  };

  const deleteLesson = (lessonId) => {
    onChange({ ...module, lessons: module.lessons.filter(l => l.id !== lessonId) });
  };

  return (
    <div className="border-2 border-border rounded-2xl overflow-hidden bg-muted/20">
      <div className="flex items-center gap-2 px-4 py-3 bg-card">
        <GripVertical className="w-4 h-4 text-muted-foreground/40 cursor-grab flex-shrink-0" />
        <div className="flex-1">
          <Input
            value={module.title || ''}
            onChange={e => onChange({ ...module, title: e.target.value })}
            placeholder="שם המודול (לדוגמה: מבוא לנושא)"
            className="h-8 text-sm font-semibold border-0 bg-transparent p-0 focus-visible:ring-0 focus-visible:ring-offset-0"
          />
        </div>
        <span className="text-xs text-muted-foreground">{(module.lessons || []).length} שיעורים</span>
        <button onClick={() => setOpen(!open)} className="p-1 text-muted-foreground hover:text-foreground">
          {open ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>
        <button onClick={onDelete} className="p-1 text-muted-foreground hover:text-red-500">
          <Trash2 className="w-3.5 h-3.5" />
        </button>
      </div>
      {open && (
        <div className="p-3 space-y-2">
          {(module.lessons || []).map(lesson => (
            <LessonEditor
              key={lesson.id}
              lesson={lesson}
              onChange={updated => updateLesson(lesson.id, updated)}
              onDelete={() => deleteLesson(lesson.id)}
            />
          ))}
          <button
            onClick={addLesson}
            className="w-full py-2 border border-dashed border-border rounded-xl text-xs text-muted-foreground hover:text-foreground hover:border-muted-foreground transition-all flex items-center justify-center gap-1.5"
          >
            <Plus className="w-3.5 h-3.5" /> הוסף שיעור
          </button>
        </div>
      )}
    </div>
  );
}

export default function CourseBuilder({ course, onSaved, onBack }) {
  const [data, setData] = useState(course || {
    title: '', description: '', cover_image: '', price: 0, original_price: 0,
    category: '', level: 'beginner', language: 'עברית', status: 'draft',
    instructor_name: '', instructor_bio: '', modules: [],
    what_you_learn: [''], requirements: [''],
  });
  const [activeTab, setActiveTab] = useState('info'); // info | curriculum | settings
  const [saving, setSaving] = useState(false);
  const { toast } = useToast();

  const save = async () => {
    if (!data.title.trim()) return;
    setSaving(true);
    if (data.id) {
      await base44.entities.Course.update(data.id, data);
    } else {
      await base44.entities.Course.create(data);
    }
    setSaving(false);
    toast({ title: 'הקורס נשמר בהצלחה!' });
    onSaved();
  };

  const addModule = () => {
    const newModule = { id: `module_${Date.now()}`, title: '', lessons: [] };
    setData(d => ({ ...d, modules: [...(d.modules || []), newModule] }));
  };

  const updateModule = (moduleId, updated) => {
    setData(d => ({ ...d, modules: d.modules.map(m => m.id === moduleId ? updated : m) }));
  };

  const deleteModule = (moduleId) => {
    setData(d => ({ ...d, modules: d.modules.filter(m => m.id !== moduleId) }));
  };

  const updateList = (field, index, value) => {
    const arr = [...(data[field] || [])];
    arr[index] = value;
    setData(d => ({ ...d, [field]: arr }));
  };

  const addListItem = (field) => setData(d => ({ ...d, [field]: [...(d[field] || []), ''] }));
  const removeListItem = (field, index) => setData(d => ({ ...d, [field]: d[field].filter((_, i) => i !== index) }));

  const tabs = [
    { id: 'info', label: 'מידע כללי' },
    { id: 'curriculum', label: 'תוכן הקורס' },
    { id: 'settings', label: 'הגדרות' },
    { id: 'registration', label: 'דף הרשמה' },
    { id: 'domain', label: 'דומיין' },
  ];

  return (
    <div className="h-full flex flex-col" dir="rtl">
      {/* Top bar */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-border bg-card shrink-0">
        <div className="flex items-center gap-3">
          <button onClick={onBack} className="flex items-center gap-1.5 text-muted-foreground hover:text-foreground text-sm transition-colors">
            <ChevronLeft className="w-4 h-4 rtl-flip" />
            חזרה לקורסים
          </button>
          <div className="w-px h-5 bg-border" />
          <h2 className="font-bold text-foreground">{data.id ? 'עריכת קורס' : 'קורס חדש'}</h2>
        </div>
        <div className="flex gap-2">
          <Button size="sm" variant="outline" onClick={() => setData(d => ({ ...d, status: d.status === 'published' ? 'draft' : 'published' }))}>
            {data.status === 'published' ? '○ הפוך לטיוטה' : '● פרסם'}
          </Button>
          <Button size="sm" onClick={save} disabled={saving} style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)' }}>
            <Save className="w-3.5 h-3.5 ml-1" />
            {saving ? 'שומר...' : 'שמור'}
          </Button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-0 border-b border-border bg-card shrink-0 px-6">
        {tabs.map(t => (
          <button
            key={t.id}
            onClick={() => setActiveTab(t.id)}
            className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors ${activeTab === t.id ? 'border-primary text-primary' : 'border-transparent text-muted-foreground hover:text-foreground'}`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-6">
        {/* INFO TAB */}
        {activeTab === 'info' && (
          <div className="max-w-2xl space-y-5">
            <div>
              <Label className="text-sm font-medium mb-2 block">שם הקורס *</Label>
              <Input value={data.title} onChange={e => setData(d => ({ ...d, title: e.target.value }))} placeholder="לדוגמה: קורס שיווק דיגיטלי מ-A ל-Z" className="h-10" />
            </div>
            <div>
              <Label className="text-sm font-medium mb-2 block">תיאור הקורס</Label>
              <Textarea value={data.description} onChange={e => setData(d => ({ ...d, description: e.target.value }))} placeholder="תאר מה הסטודנטים ילמדו..." className="resize-none h-28" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label className="text-sm font-medium mb-2 block">מחיר (₪)</Label>
                <Input type="number" value={data.price} onChange={e => setData(d => ({ ...d, price: Number(e.target.value) }))} placeholder="0 = חינמי" className="h-10" />
              </div>
              <div>
                <Label className="text-sm font-medium mb-2 block">מחיר מקורי (לחצות)</Label>
                <Input type="number" value={data.original_price} onChange={e => setData(d => ({ ...d, original_price: Number(e.target.value) }))} className="h-10" />
              </div>
            </div>
            <div>
              <Label className="text-sm font-medium mb-2 block">תמונת כריכה (URL)</Label>
              <Input value={data.cover_image} onChange={e => setData(d => ({ ...d, cover_image: e.target.value }))} placeholder="https://..." className="h-10" dir="ltr" />
              {data.cover_image && <img src={data.cover_image} alt="" className="mt-2 rounded-xl h-32 w-full object-cover" />}
            </div>

            {/* What you'll learn */}
            <div>
              <Label className="text-sm font-medium mb-2 block">מה תלמד בקורס זה</Label>
              <div className="space-y-2">
                {(data.what_you_learn || []).map((item, i) => (
                  <div key={i} className="flex gap-2">
                    <Input value={item} onChange={e => updateList('what_you_learn', i, e.target.value)} placeholder={`נקודה ${i + 1}`} className="h-8 text-sm flex-1" />
                    <button onClick={() => removeListItem('what_you_learn', i)} className="text-muted-foreground hover:text-red-500 transition-colors">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
                <button onClick={() => addListItem('what_you_learn')} className="text-xs text-primary hover:text-primary/80 flex items-center gap-1 transition-colors">
                  <Plus className="w-3.5 h-3.5" /> הוסף נקודה
                </button>
              </div>
            </div>

            {/* Instructor */}
            <div className="border border-border rounded-2xl p-4 space-y-3">
              <Label className="text-sm font-semibold block">פרטי המדריך</Label>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label className="text-xs text-muted-foreground mb-1 block">שם</Label>
                  <Input value={data.instructor_name} onChange={e => setData(d => ({ ...d, instructor_name: e.target.value }))} className="h-8 text-sm" />
                </div>
                <div>
                  <Label className="text-xs text-muted-foreground mb-1 block">תמונה (URL)</Label>
                  <Input value={data.instructor_avatar} onChange={e => setData(d => ({ ...d, instructor_avatar: e.target.value }))} className="h-8 text-sm" dir="ltr" />
                </div>
              </div>
              <div>
                <Label className="text-xs text-muted-foreground mb-1 block">ביוגרפיה קצרה</Label>
                <Textarea value={data.instructor_bio} onChange={e => setData(d => ({ ...d, instructor_bio: e.target.value }))} className="text-sm resize-none h-16" />
              </div>
            </div>
          </div>
        )}

        {/* CURRICULUM TAB */}
        {activeTab === 'curriculum' && (
          <div className="max-w-2xl space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-foreground">מבנה הקורס</h3>
                <p className="text-xs text-muted-foreground mt-0.5">{(data.modules || []).length} מודולים · {(data.modules || []).reduce((s, m) => s + (m.lessons || []).length, 0)} שיעורים</p>
              </div>
              <Button size="sm" onClick={addModule} variant="outline" className="gap-1.5 text-xs">
                <Plus className="w-3.5 h-3.5" /> הוסף מודול
              </Button>
            </div>

            {(data.modules || []).length === 0 ? (
              <div className="text-center py-12 border-2 border-dashed border-border rounded-2xl">
                <p className="text-muted-foreground text-sm mb-3">אין מודולים עדיין</p>
                <Button size="sm" onClick={addModule} variant="outline">הוסף מודול ראשון</Button>
              </div>
            ) : (
              <div className="space-y-3">
                {(data.modules || []).map(module => (
                  <ModuleEditor
                    key={module.id}
                    module={module}
                    onChange={updated => updateModule(module.id, updated)}
                    onDelete={() => deleteModule(module.id)}
                  />
                ))}
              </div>
            )}
          </div>
        )}

        {/* REGISTRATION TAB */}
        {activeTab === 'registration' && data.id && (
          <div className="max-w-3xl">
            <CourseRegistrationBuilder
              course={data}
              onSaved={() => toast({ title: 'דף ההרשמה נשמר!' })}
            />
          </div>
        )}
        {activeTab === 'registration' && !data.id && (
          <div className="max-w-2xl py-12 text-center border-2 border-dashed border-border rounded-2xl">
            <p className="text-muted-foreground text-sm">שמור את הקורס תחילה כדי לבנות דף הרשמה</p>
          </div>
        )}

        {/* DOMAIN TAB */}
        {activeTab === 'domain' && data.id && (
          <CourseDomainPanel data={data} setData={setData} />
        )}
        {activeTab === 'domain' && !data.id && (
          <div className="max-w-2xl py-12 text-center border-2 border-dashed border-border rounded-2xl">
            <p className="text-muted-foreground text-sm">שמור את הקורס תחילה כדי לחבר דומיין</p>
          </div>
        )}

        {/* SETTINGS TAB */}
        {activeTab === 'settings' && (
          <div className="max-w-2xl space-y-5">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label className="text-sm font-medium mb-2 block">רמת הקורס</Label>
                <div className="space-y-1.5">
                  {[{ v: 'beginner', l: 'מתחילים' }, { v: 'intermediate', l: 'בינוני' }, { v: 'advanced', l: 'מתקדם' }].map(opt => (
                    <button
                      key={opt.v}
                      onClick={() => setData(d => ({ ...d, level: opt.v }))}
                      className={`w-full text-right px-3 py-2 rounded-xl border text-sm transition-all ${data.level === opt.v ? 'border-primary bg-primary/10 text-primary font-semibold' : 'border-border text-muted-foreground hover:border-muted-foreground'}`}
                    >
                      {opt.l}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <Label className="text-sm font-medium mb-2 block">שפת הקורס</Label>
                <Input value={data.language} onChange={e => setData(d => ({ ...d, language: e.target.value }))} className="h-10" />
                <Label className="text-sm font-medium mb-2 block mt-4">קטגוריה</Label>
                <Input value={data.category} onChange={e => setData(d => ({ ...d, category: e.target.value }))} placeholder="שיווק, פיתוח, עסקים..." className="h-10" />
              </div>
            </div>

            {/* Requirements */}
            <div>
              <Label className="text-sm font-medium mb-2 block">דרישות קדם</Label>
              <div className="space-y-2">
                {(data.requirements || []).map((item, i) => (
                  <div key={i} className="flex gap-2">
                    <Input value={item} onChange={e => updateList('requirements', i, e.target.value)} placeholder="דרישה קדם..." className="h-8 text-sm flex-1" />
                    <button onClick={() => removeListItem('requirements', i)} className="text-muted-foreground hover:text-red-500 transition-colors">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
                <button onClick={() => addListItem('requirements')} className="text-xs text-primary hover:text-primary/80 flex items-center gap-1">
                  <Plus className="w-3.5 h-3.5" /> הוסף דרישה
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}