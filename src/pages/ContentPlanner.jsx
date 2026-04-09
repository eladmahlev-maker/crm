import { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { Plus, Calendar, Wand2, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import PageHeader from '@/components/shared/PageHeader';
import { useToast } from '@/components/ui/use-toast';

const PLATFORM_CONFIG = {
  facebook: { label: 'פייסבוק', color: 'bg-blue-100 text-blue-700' },
  instagram: { label: 'אינסטגרם', color: 'bg-pink-100 text-pink-700' },
  linkedin: { label: 'לינקדאין', color: 'bg-sky-100 text-sky-700' },
  tiktok: { label: 'טיקטוק', color: 'bg-purple-100 text-purple-700' },
};

const DAYS_HE = ['ראשון', 'שני', 'שלישי', 'רביעי', 'חמישי', 'שישי', 'שבת'];
const MONTHS_HE = ['ינואר','פברואר','מרץ','אפריל','מאי','יוני','יולי','אוגוסט','ספטמבר','אוקטובר','נובמבר','דצמבר'];

export default function ContentPlanner() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showDialog, setShowDialog] = useState(false);
  const [selectedPost, setSelectedPost] = useState(null);
  const [currentDate, setCurrentDate] = useState(new Date());
  const [generatingAI, setGeneratingAI] = useState(false);
  const [form, setForm] = useState({ title: '', content: '', platform: 'facebook', scheduled_date: '', topic: '', status: 'draft' });
  const { toast } = useToast();

  const loadPosts = async () => {
    const data = await base44.entities.ContentPost.list('-scheduled_date', 100);
    setPosts(data);
    setLoading(false);
  };

  useEffect(() => { loadPosts(); }, []);

  // Calendar helpers
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const calendarDays = [];
  for (let i = 0; i < firstDay; i++) calendarDays.push(null);
  for (let d = 1; d <= daysInMonth; d++) calendarDays.push(d);

  const getPostsForDay = (day) => {
    if (!day) return [];
    return posts.filter(p => {
      if (!p.scheduled_date) return false;
      const d = new Date(p.scheduled_date);
      return d.getFullYear() === year && d.getMonth() === month && d.getDate() === day;
    });
  };

  const generateAI = async () => {
    if (!form.topic) { toast({ title: 'הכנס נושא לפני יצירת תוכן', variant: 'destructive' }); return; }
    setGeneratingAI(true);
    const res = await base44.integrations.Core.InvokeLLM({
      prompt: `כתוב פוסט לרשת חברתית בעברית על הנושא: "${form.topic}". 
הפוסט צריך להיות עבור ${PLATFORM_CONFIG[form.platform]?.label || form.platform}.
כלול: כותרת מושכת, תוכן מעניין ומקצועי, קריאה לפעולה, והאשטגים רלוונטיים.
הפוסט צריך להיות מותאם לקהל ישראלי.
החזר JSON עם: title (כותרת), content (תוכן הפוסט).`,
      response_json_schema: {
        type: 'object',
        properties: {
          title: { type: 'string' },
          content: { type: 'string' },
        }
      }
    });
    setForm(f => ({ ...f, title: res.title || f.title, content: res.content || '' }));
    setGeneratingAI(false);
    toast({ title: 'תוכן נוצר בהצלחה!' });
  };

  const savePost = async () => {
    if (!form.title.trim()) return;
    const data = { ...form, scheduled_date: form.scheduled_date ? new Date(form.scheduled_date).toISOString() : null };
    if (selectedPost) {
      await base44.entities.ContentPost.update(selectedPost.id, data);
      toast({ title: 'פוסט עודכן' });
    } else {
      await base44.entities.ContentPost.create(data);
      toast({ title: 'פוסט נוצר' });
    }
    setShowDialog(false);
    loadPosts();
  };

  const openNew = (day = null) => {
    setSelectedPost(null);
    const dateStr = day ? `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}` : '';
    setForm({ title: '', content: '', platform: 'facebook', scheduled_date: dateStr, topic: '', status: 'draft' });
    setShowDialog(true);
  };

  const openEdit = (post) => {
    setSelectedPost(post);
    setForm({
      title: post.title, content: post.content || '', platform: post.platform || 'facebook',
      scheduled_date: post.scheduled_date ? post.scheduled_date.split('T')[0] : '',
      topic: post.topic || '', status: post.status || 'draft'
    });
    setShowDialog(true);
  };

  return (
    <div dir="rtl">
      <PageHeader
        title='תכנון תוכן'
        subtitle="לו״ז פרסומים ויצירת תוכן עם AI"
        actions={
          <Button onClick={() => openNew()} className="gap-2 gradient-primary text-white">
            <Plus className="w-4 h-4" />
            פוסט חדש
          </Button>
        }
      />

      {/* Calendar Navigation */}
      <div className="flex items-center justify-between mb-6 bg-card p-4 rounded-2xl border border-border shadow-sm">
        <button onClick={() => setCurrentDate(new Date(year, month - 1, 1))} className="p-2 rounded-xl hover:bg-muted transition-colors">
          ‹
        </button>
        <h2 className="font-bold text-lg text-foreground">{MONTHS_HE[month]} {year}</h2>
        <button onClick={() => setCurrentDate(new Date(year, month + 1, 1))} className="p-2 rounded-xl hover:bg-muted transition-colors">
          ›
        </button>
      </div>

      {/* Calendar Grid */}
      <div className="bg-card rounded-2xl border border-border shadow-sm overflow-hidden mb-6">
        <div className="grid grid-cols-7 border-b border-border">
          {DAYS_HE.map(d => (
            <div key={d} className="p-3 text-center text-xs font-semibold text-muted-foreground bg-muted/40">{d}</div>
          ))}
        </div>
        <div className="grid grid-cols-7">
          {calendarDays.map((day, idx) => {
            const dayPosts = getPostsForDay(day);
            const isToday = day && new Date().getDate() === day && new Date().getMonth() === month && new Date().getFullYear() === year;
            return (
              <div
                key={idx}
                className={`min-h-[90px] p-2 border-b border-r border-border last:border-r-0 ${day ? 'cursor-pointer hover:bg-muted/30' : 'bg-muted/20'} transition-colors`}
                onClick={() => day && openNew(day)}
              >
                {day && (
                  <>
                    <span className={`text-sm font-medium w-7 h-7 flex items-center justify-center rounded-full ${isToday ? 'bg-primary text-white' : 'text-foreground'}`}>
                      {day}
                    </span>
                    <div className="mt-1 space-y-1">
                      {dayPosts.slice(0, 2).map(post => (
                        <div
                          key={post.id}
                          onClick={e => { e.stopPropagation(); openEdit(post); }}
                          className={`text-xs px-2 py-0.5 rounded-md truncate cursor-pointer ${PLATFORM_CONFIG[post.platform]?.color || 'bg-gray-100 text-gray-700'}`}
                        >
                          {post.title}
                        </div>
                      ))}
                      {dayPosts.length > 2 && (
                        <div className="text-xs text-muted-foreground px-1">+{dayPosts.length - 2} עוד</div>
                      )}
                    </div>
                  </>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Upcoming posts list */}
      <div className="bg-card rounded-2xl border border-border shadow-sm p-5">
        <h3 className="font-bold text-foreground mb-4">פוסטים מתוזמנים</h3>
        {posts.filter(p => p.status === 'scheduled').length === 0 ? (
          <p className="text-muted-foreground text-sm text-center py-6">אין פוסטים מתוזמנים</p>
        ) : (
          <div className="space-y-3">
            {posts.filter(p => p.status === 'scheduled').map(post => (
              <div key={post.id} className="flex items-center gap-4 p-3 bg-muted/40 rounded-xl cursor-pointer hover:bg-muted/60 transition-colors" onClick={() => openEdit(post)}>
                <div className="flex-1">
                  <p className="font-medium text-sm text-foreground">{post.title}</p>
                  <p className="text-xs text-muted-foreground mt-0.5 line-clamp-1">{post.content}</p>
                </div>
                <Badge className={PLATFORM_CONFIG[post.platform]?.color || ''}>{PLATFORM_CONFIG[post.platform]?.label}</Badge>
                {post.scheduled_date && (
                  <span className="text-xs text-muted-foreground">
                    {new Date(post.scheduled_date).toLocaleDateString('he-IL')}
                  </span>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Dialog */}
      <Dialog open={showDialog} onOpenChange={setShowDialog}>
        <DialogContent className="max-w-lg" dir="rtl">
          <DialogHeader>
            <DialogTitle>{selectedPost ? 'עריכת פוסט' : 'פוסט חדש'}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 mt-2">
            {/* AI Generator */}
            <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-xl p-4 border border-purple-100">
              <p className="text-sm font-semibold text-purple-700 mb-2 flex items-center gap-2">
                <Wand2 className="w-4 h-4" />
                יצירת תוכן עם AI
              </p>
              <div className="flex gap-2">
                <Input
                  value={form.topic}
                  onChange={e => setForm({...form, topic: e.target.value})}
                  placeholder="נושא לפוסט (למשל: קידום מכירות, מוצר חדש...)"
                  className="flex-1 bg-white"
                />
                <Button onClick={generateAI} disabled={generatingAI} className="gap-1 bg-purple-600 hover:bg-purple-700 text-white">
                  <Wand2 className="w-3.5 h-3.5" />
                  {generatingAI ? 'יוצר...' : 'צור'}
                </Button>
              </div>
            </div>

            <div>
              <Label>כותרת *</Label>
              <Input value={form.title} onChange={e => setForm({...form, title: e.target.value})} placeholder="כותרת הפוסט" className="mt-1" />
            </div>
            <div>
              <Label>תוכן</Label>
              <Textarea value={form.content} onChange={e => setForm({...form, content: e.target.value})} placeholder="תוכן הפוסט..." className="mt-1" rows={4} />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>פלטפורמה</Label>
                <Select value={form.platform} onValueChange={val => setForm({...form, platform: val})}>
                  <SelectTrigger className="mt-1"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="facebook">פייסבוק</SelectItem>
                    <SelectItem value="instagram">אינסטגרם</SelectItem>
                    <SelectItem value="linkedin">לינקדאין</SelectItem>
                    <SelectItem value="tiktok">טיקטוק</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>סטטוס</Label>
                <Select value={form.status} onValueChange={val => setForm({...form, status: val})}>
                  <SelectTrigger className="mt-1"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="draft">טיוטה</SelectItem>
                    <SelectItem value="scheduled">מתוזמן</SelectItem>
                    <SelectItem value="published">פורסם</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div>
              <Label>תאריך פרסום</Label>
              <Input type="date" value={form.scheduled_date} onChange={e => setForm({...form, scheduled_date: e.target.value})} className="mt-1" />
            </div>
            <div className="flex gap-3 pt-2">
              <Button onClick={savePost} className="flex-1 gradient-primary text-white">
                <Send className="w-4 h-4 ml-2" />
                שמור
              </Button>
              <Button variant="outline" onClick={() => setShowDialog(false)}>ביטול</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}