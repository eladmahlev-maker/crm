import { useState } from 'react';
import { Zap, MessageSquare, Phone, Mail, Star, Bell, Users, CheckSquare } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';
import PageHeader from '@/components/shared/PageHeader';
import { useToast } from '@/components/ui/use-toast';

const AUTOMATIONS = [
  {
    id: 'whatsapp_new_lead',
    icon: MessageSquare,
    color: 'bg-green-100 text-green-600',
    title: 'WhatsApp לליד חדש',
    desc: 'שלח הודעת WhatsApp אוטומטית לכל ליד חדש תוך שניות',
    trigger: 'ליד חדש נכנס',
    action: 'שליחת WhatsApp',
    category: 'תגובה מיידית',
    active: true,
  },
  {
    id: 'sms_new_lead',
    icon: Phone,
    color: 'bg-blue-100 text-blue-600',
    title: 'SMS לליד חדש',
    desc: 'שלח SMS מיידי לכל ליד חדש',
    trigger: 'ליד חדש נכנס',
    action: 'שליחת SMS',
    category: 'תגובה מיידית',
    active: false,
  },
  {
    id: 'email_followup',
    icon: Mail,
    color: 'bg-purple-100 text-purple-600',
    title: 'מייל מעקב אוטומטי',
    desc: 'שלח מייל מעקב 24 שעות אחרי שהליד נכנס',
    trigger: '24 שעות מכניסת הליד',
    action: 'שליחת מייל',
    category: 'מעקב',
    active: true,
  },
  {
    id: 'lead_score_video',
    icon: Star,
    color: 'bg-yellow-100 text-yellow-600',
    title: 'ניקוד — צפייה בוידאו',
    desc: 'הוסף 20 נקודות לליד שצפה בוידאו מלא',
    trigger: 'ליד צפה בוידאו',
    action: '+20 נקודות',
    category: 'ניקוד לידים',
    active: true,
  },
  {
    id: 'lead_score_form',
    icon: Star,
    color: 'bg-yellow-100 text-yellow-600',
    title: 'ניקוד — מילוי טופס',
    desc: 'הוסף 30 נקודות לליד שמילא טופס מלא',
    trigger: 'ליד מילא טופס',
    action: '+30 נקודות',
    category: 'ניקוד לידים',
    active: true,
  },
  {
    id: 'task_followup',
    icon: CheckSquare,
    color: 'bg-orange-100 text-orange-600',
    title: 'תזכורת מעקב אוטומטית',
    desc: 'צור משימת מעקב אוטומטית 3 ימים לאחר כניסת הליד',
    trigger: '3 ימים מכניסת הליד',
    action: 'יצירת משימה',
    category: 'מעקב',
    active: false,
  },
  {
    id: 'assign_lead',
    icon: Users,
    color: 'bg-pink-100 text-pink-600',
    title: 'הקצאה אוטומטית',
    desc: 'חלק לידים אוטומטית בין אנשי המכירות בצורה שווה',
    trigger: 'ליד חדש נכנס',
    action: 'הקצאה לנציג',
    category: 'ניהול צוות',
    active: false,
  },
  {
    id: 'notification_high_score',
    icon: Bell,
    color: 'bg-red-100 text-red-600',
    title: 'התראה — ליד חם',
    desc: 'שלח התראה כשליד מגיע ל-80 נקודות ומעלה',
    trigger: 'ניקוד ≥ 80',
    action: 'התראת push',
    category: 'התראות',
    active: true,
  },
];

const CATEGORIES = ['הכל', 'תגובה מיידית', 'מעקב', 'ניקוד לידים', 'ניהול צוות', 'התראות'];

export default function Automation() {
  const [automations, setAutomations] = useState(AUTOMATIONS);
  const [activeCategory, setActiveCategory] = useState('הכל');
  const { toast } = useToast();

  const toggleAutomation = (id) => {
    setAutomations(prev => prev.map(a => a.id === id ? { ...a, active: !a.active } : a));
    const automation = automations.find(a => a.id === id);
    toast({ title: automation?.active ? 'אוטומציה כובתה' : 'אוטומציה הופעלה' });
  };

  const filtered = activeCategory === 'הכל' ? automations : automations.filter(a => a.category === activeCategory);
  const activeCount = automations.filter(a => a.active).length;

  return (
    <div dir="rtl">
      <PageHeader
        title="אוטומציות"
        subtitle={`${activeCount} מתוך ${automations.length} אוטומציות פעילות`}
      />

      {/* Summary */}
      <div className="bg-gradient-to-r from-primary/10 to-purple-500/10 rounded-2xl p-5 mb-6 border border-primary/20">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 gradient-primary rounded-xl flex items-center justify-center">
            <Zap className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="font-bold text-foreground">מנוע האוטומציה</h3>
            <p className="text-sm text-muted-foreground">האוטומציות רצות ברקע ומטפלות בלידים שלך בזמן אמת</p>
          </div>
          <div className="mr-auto text-center">
            <p className="text-3xl font-bold text-primary">{activeCount}</p>
            <p className="text-xs text-muted-foreground">פעילות</p>
          </div>
        </div>
      </div>

      {/* Category tabs */}
      <div className="flex gap-2 mb-6 flex-wrap">
        {CATEGORIES.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
              activeCategory === cat ? 'bg-primary text-white shadow-sm' : 'bg-card text-muted-foreground hover:text-foreground border border-border'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Automations grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {filtered.map(automation => {
          const Icon = automation.icon;
          return (
            <div
              key={automation.id}
              className={`bg-card rounded-2xl border shadow-sm p-5 transition-all ${automation.active ? 'border-primary/20 shadow-glow' : 'border-border'}`}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-start gap-3">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${automation.color}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-foreground">{automation.title}</h3>
                    <p className="text-sm text-muted-foreground mt-0.5">{automation.desc}</p>
                  </div>
                </div>
                <Switch
                  checked={automation.active}
                  onCheckedChange={() => toggleAutomation(automation.id)}
                />
              </div>
              <div className="flex items-center gap-2">
                <Badge variant="outline" className="text-xs">
                  🔔 {automation.trigger}
                </Badge>
                <span className="text-muted-foreground text-xs">→</span>
                <Badge variant="outline" className="text-xs">
                  ⚡ {automation.action}
                </Badge>
                <Badge className={`mr-auto text-xs ${automation.active ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'}`}>
                  {automation.active ? 'פעיל' : 'כבוי'}
                </Badge>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}