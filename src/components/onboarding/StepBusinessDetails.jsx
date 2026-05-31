import { useState, useEffect } from 'react';
import { Building2, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { base44 } from '@/api/base44Client';
import { useToast } from '@/components/ui/use-toast';

export default function StepBusinessDetails({ onNext, onBack, user }) {
  const [form, setForm] = useState({
    business_name: '',
    owner_full_name: user?.full_name || '',
    owner_email: user?.email || '',
    owner_phone: '',
    industry: '',
  });
  const [profileId, setProfileId] = useState(null);
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    base44.entities.BusinessProfile.list().then(profiles => {
      if (profiles?.[0]) {
        setProfileId(profiles[0].id);
        setForm(f => ({ ...f, ...profiles[0] }));
      }
      setLoading(false);
    });
  }, []);

  const handleNext = async () => {
    if (!form.business_name.trim()) {
      toast({ title: 'נא להזין שם עסק', variant: 'destructive' });
      return;
    }
    setSaving(true);
    if (profileId) {
      await base44.entities.BusinessProfile.update(profileId, form);
    } else {
      await base44.entities.BusinessProfile.create(form);
    }
    if (form.owner_full_name && form.owner_full_name !== user?.full_name) {
      await base44.auth.updateMe({ full_name: form.owner_full_name });
    }
    setSaving(false);
    toast({ title: 'פרטי העסק נשמרו!' });
    onNext();
  };

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto py-4">
      <div className="text-center mb-8">
        <div className="w-14 h-14 mx-auto mb-4 rounded-2xl flex items-center justify-center bg-indigo-100">
          <Building2 className="w-7 h-7 text-indigo-600" />
        </div>
        <h2 className="text-2xl md:text-3xl font-black text-foreground mb-2">פרטי הלקוח והעסק</h2>
        <p className="text-muted-foreground">מידע בסיסי שיופיע בכל המערכת</p>
      </div>

      <div className="bg-card border border-border rounded-3xl p-5 md:p-7 space-y-4 mb-6">
        <div>
          <Label className="text-sm font-semibold mb-1.5 block">שם העסק *</Label>
          <Input
            value={form.business_name}
            onChange={e => setForm(f => ({ ...f, business_name: e.target.value }))}
            placeholder="לדוגמה: הסטודיו של אלעד"
          />
        </div>
        <div>
          <Label className="text-sm font-semibold mb-1.5 block">שם מלא של בעל העסק *</Label>
          <Input
            value={form.owner_full_name}
            onChange={e => setForm(f => ({ ...f, owner_full_name: e.target.value }))}
            placeholder="ישראל ישראלי"
          />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label className="text-sm font-semibold mb-1.5 block">אימייל</Label>
            <Input
              type="email"
              value={form.owner_email}
              onChange={e => setForm(f => ({ ...f, owner_email: e.target.value }))}
              placeholder="email@example.com"
              dir="ltr"
            />
          </div>
          <div>
            <Label className="text-sm font-semibold mb-1.5 block">טלפון</Label>
            <Input
              value={form.owner_phone}
              onChange={e => setForm(f => ({ ...f, owner_phone: e.target.value }))}
              placeholder="050-0000000"
              dir="ltr"
            />
          </div>
        </div>
        <div>
          <Label className="text-sm font-semibold mb-1.5 block">תחום העסק (אופציונלי)</Label>
          <Input
            value={form.industry}
            onChange={e => setForm(f => ({ ...f, industry: e.target.value }))}
            placeholder="לדוגמה: שיווק דיגיטלי, ייעוץ עסקי"
          />
        </div>
      </div>

      <div className="flex gap-3 justify-between">
        <Button variant="outline" onClick={onBack}>← חזרה</Button>
        <Button
          onClick={handleNext}
          disabled={saving || !form.business_name.trim()}
          className="gap-2 px-6"
          style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)', color: '#fff' }}
        >
          {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : 'המשך'}
        </Button>
      </div>
    </div>
  );
}