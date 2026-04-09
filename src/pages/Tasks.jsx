import { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { Plus, CheckSquare, Clock, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import PageHeader from '@/components/shared/PageHeader';
import { useToast } from '@/components/ui/use-toast';

const PRIORITY_CONFIG = {
  high: { label: 'גבוהה', color: 'bg-red-100 text-red-700', dot: 'bg-red-500' },
  medium: { label: 'בינונית', color: 'bg-yellow-100 text-yellow-700', dot: 'bg-yellow-500' },
  low: { label: 'נמוכה', color: 'bg-green-100 text-green-700', dot: 'bg-green-500' },
};

const STATUS_CONFIG = {
  pending: { label: 'ממתין', icon: Clock, color: 'text-yellow-600' },
  in_progress: { label: 'בביצוע', icon: AlertCircle, color: 'text-blue-600' },
  done: { label: 'הושלם', icon: CheckSquare, color: 'text-green-600' },
};

export default function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showDialog, setShowDialog] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);
  const [filterStatus, setFilterStatus] = useState('all');
  const [form, setForm] = useState({ title: '', description: '', priority: 'medium', status: 'pending', due_date: '', assigned_to: '' });
  const { toast } = useToast();

  const loadTasks = async () => {
    const data = await base44.entities.Task.list('-created_date', 100);
    setTasks(data);
    setLoading(false);
  };

  useEffect(() => { loadTasks(); }, []);

  const filteredTasks = tasks.filter(t => filterStatus === 'all' || t.status === filterStatus);

  const openNew = () => {
    setSelectedTask(null);
    setForm({ title: '', description: '', priority: 'medium', status: 'pending', due_date: '', assigned_to: '' });
    setShowDialog(true);
  };

  const openEdit = (task) => {
    setSelectedTask(task);
    setForm({ title: task.title, description: task.description || '', priority: task.priority || 'medium', status: task.status || 'pending', due_date: task.due_date ? task.due_date.split('T')[0] : '', assigned_to: task.assigned_to || '' });
    setShowDialog(true);
  };

  const saveTask = async () => {
    if (!form.title.trim()) return;
    const data = { ...form, due_date: form.due_date ? new Date(form.due_date).toISOString() : null };
    if (selectedTask) {
      await base44.entities.Task.update(selectedTask.id, data);
      toast({ title: 'משימה עודכנה' });
    } else {
      await base44.entities.Task.create(data);
      toast({ title: 'משימה נוצרה' });
    }
    setShowDialog(false);
    loadTasks();
  };

  const toggleDone = async (task) => {
    const newStatus = task.status === 'done' ? 'pending' : 'done';
    await base44.entities.Task.update(task.id, { status: newStatus });
    loadTasks();
  };

  const groupedTasks = {
    pending: filteredTasks.filter(t => t.status === 'pending'),
    in_progress: filteredTasks.filter(t => t.status === 'in_progress'),
    done: filteredTasks.filter(t => t.status === 'done'),
  };

  return (
    <div dir="rtl">
      <PageHeader
        title="משימות"
        subtitle="ניהול משימות ומעקב"
        actions={
          <Button onClick={openNew} className="gap-2 gradient-primary text-white">
            <Plus className="w-4 h-4" />
            משימה חדשה
          </Button>
        }
      />

      {/* Filter */}
      <div className="flex gap-2 mb-6">
        {['all', 'pending', 'in_progress', 'done'].map(s => (
          <button
            key={s}
            onClick={() => setFilterStatus(s)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
              filterStatus === s ? 'bg-primary text-white shadow-sm' : 'bg-card text-muted-foreground hover:text-foreground border border-border'
            }`}
          >
            {s === 'all' ? 'הכל' : STATUS_CONFIG[s]?.label}
            <span className="mr-2 text-xs opacity-70">
              ({s === 'all' ? tasks.length : tasks.filter(t => t.status === s).length})
            </span>
          </button>
        ))}
      </div>

      {/* Columns */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {['pending', 'in_progress', 'done'].map(status => {
          const config = STATUS_CONFIG[status];
          const Icon = config.icon;
          const items = groupedTasks[status];
          return (
            <div key={status} className="bg-card rounded-2xl border border-border shadow-sm overflow-hidden">
              <div className="px-5 py-4 border-b border-border flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Icon className={`w-4 h-4 ${config.color}`} />
                  <span className="font-semibold text-foreground">{config.label}</span>
                </div>
                <span className="text-xs bg-muted px-2 py-0.5 rounded-full text-muted-foreground">{items.length}</span>
              </div>
              <div className="p-4 space-y-3 min-h-[200px]">
                {loading ? (
                  <div className="h-20 bg-muted rounded-xl animate-pulse" />
                ) : items.length === 0 ? (
                  <p className="text-muted-foreground text-sm text-center py-8">אין משימות</p>
                ) : (
                  items.map(task => {
                    const priority = PRIORITY_CONFIG[task.priority] || PRIORITY_CONFIG.medium;
                    return (
                      <div
                        key={task.id}
                        className="p-4 bg-background rounded-xl border border-border hover:shadow-sm transition-all cursor-pointer"
                        onClick={() => openEdit(task)}
                      >
                        <div className="flex items-start gap-3">
                          <button
                            onClick={e => { e.stopPropagation(); toggleDone(task); }}
                            className={`mt-0.5 w-4 h-4 rounded border-2 flex-shrink-0 flex items-center justify-center transition-all ${
                              task.status === 'done' ? 'bg-green-500 border-green-500' : 'border-muted-foreground/40 hover:border-primary'
                            }`}
                          >
                            {task.status === 'done' && <span className="text-white text-xs">✓</span>}
                          </button>
                          <div className="flex-1 min-w-0">
                            <p className={`font-medium text-sm ${task.status === 'done' ? 'line-through text-muted-foreground' : 'text-foreground'}`}>
                              {task.title}
                            </p>
                            {task.description && <p className="text-xs text-muted-foreground mt-1 truncate">{task.description}</p>}
                            <div className="flex items-center gap-2 mt-2">
                              <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${priority.color}`}>{priority.label}</span>
                              {task.due_date && (
                                <span className="text-xs text-muted-foreground">
                                  {new Date(task.due_date).toLocaleDateString('he-IL')}
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Dialog */}
      <Dialog open={showDialog} onOpenChange={setShowDialog}>
        <DialogContent className="max-w-md" dir="rtl">
          <DialogHeader>
            <DialogTitle>{selectedTask ? 'עריכת משימה' : 'משימה חדשה'}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 mt-2">
            <div>
              <Label>כותרת *</Label>
              <Input value={form.title} onChange={e => setForm({...form, title: e.target.value})} placeholder="כותרת המשימה" className="mt-1" />
            </div>
            <div>
              <Label>תיאור</Label>
              <Textarea value={form.description} onChange={e => setForm({...form, description: e.target.value})} placeholder="תיאור המשימה..." className="mt-1" rows={2} />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>עדיפות</Label>
                <Select value={form.priority} onValueChange={val => setForm({...form, priority: val})}>
                  <SelectTrigger className="mt-1"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="high">גבוהה</SelectItem>
                    <SelectItem value="medium">בינונית</SelectItem>
                    <SelectItem value="low">נמוכה</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>סטטוס</Label>
                <Select value={form.status} onValueChange={val => setForm({...form, status: val})}>
                  <SelectTrigger className="mt-1"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pending">ממתין</SelectItem>
                    <SelectItem value="in_progress">בביצוע</SelectItem>
                    <SelectItem value="done">הושלם</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>תאריך יעד</Label>
                <Input type="date" value={form.due_date} onChange={e => setForm({...form, due_date: e.target.value})} className="mt-1" />
              </div>
              <div>
                <Label>משויך ל</Label>
                <Input value={form.assigned_to} onChange={e => setForm({...form, assigned_to: e.target.value})} placeholder="שם נציג" className="mt-1" />
              </div>
            </div>
            <div className="flex gap-3 pt-2">
              <Button onClick={saveTask} className="flex-1 gradient-primary text-white">שמור</Button>
              <Button variant="outline" onClick={() => setShowDialog(false)}>ביטול</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}