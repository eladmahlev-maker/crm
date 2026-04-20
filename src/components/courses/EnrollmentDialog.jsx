import { useState } from 'react';
import { base44 } from '@/api/base44Client';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/components/ui/use-toast';
import { UserPlus } from 'lucide-react';

export default function EnrollmentDialog({ open, onClose, course, onEnrolled }) {
  const [form, setForm] = useState({ student_name: '', student_email: '', student_phone: '', amount_paid: '' });
  const [saving, setSaving] = useState(false);
  const { toast } = useToast();

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const save = async () => {
    if (!form.student_email && !form.student_name) return;
    setSaving(true);
    await base44.entities.CourseEnrollment.create({
      course_id: course.id,
      student_name: form.student_name,
      student_email: form.student_email,
      student_phone: form.student_phone,
      amount_paid: form.amount_paid ? parseFloat(form.amount_paid) : 0,
      status: 'active',
      progress: 0,
      completed_lessons: [],
      enrolled_date: new Date().toISOString().split('T')[0],
    });
    // Increment enrollment count
    await base44.entities.Course.update(course.id, {
      enrollment_count: (course.enrollment_count || 0) + 1,
    });
    toast({ title: `${form.student_name || form.student_email} נרשם לקורס!` });
    setSaving(false);
    setForm({ student_name: '', student_email: '', student_phone: '', amount_paid: '' });
    onEnrolled && onEnrolled();
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-md" dir="rtl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <UserPlus className="w-4 h-4" />
            רישום סטודנט לקורס
          </DialogTitle>
          <p className="text-xs text-muted-foreground">{course?.title}</p>
        </DialogHeader>
        <div className="space-y-4 pt-2">
          <div>
            <Label className="text-xs text-muted-foreground mb-1 block">שם מלא</Label>
            <Input value={form.student_name} onChange={e => set('student_name', e.target.value)} placeholder="ישראל ישראלי" />
          </div>
          <div>
            <Label className="text-xs text-muted-foreground mb-1 block">אימייל *</Label>
            <Input type="email" value={form.student_email} onChange={e => set('student_email', e.target.value)} placeholder="email@example.com" dir="ltr" />
          </div>
          <div>
            <Label className="text-xs text-muted-foreground mb-1 block">טלפון</Label>
            <Input value={form.student_phone} onChange={e => set('student_phone', e.target.value)} placeholder="050-0000000" />
          </div>
          <div>
            <Label className="text-xs text-muted-foreground mb-1 block">סכום ששולם (₪)</Label>
            <Input type="number" value={form.amount_paid} onChange={e => set('amount_paid', e.target.value)} placeholder={`${course?.price || 0}`} />
          </div>
        </div>
        <div className="flex gap-2 pt-2">
          <Button onClick={save} disabled={saving || !form.student_email} className="flex-1" style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)' }}>
            {saving ? 'רושם...' : 'רשום סטודנט'}
          </Button>
          <Button variant="outline" onClick={onClose}>ביטול</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}