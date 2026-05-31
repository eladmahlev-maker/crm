import { Sparkles, Rocket, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function StepWelcome({ onNext, user }) {
  return (
    <div className="max-w-2xl mx-auto text-center py-8">
      <div className="w-20 h-20 mx-auto mb-6 rounded-3xl flex items-center justify-center shadow-glow animate-glow-pulse"
        style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)' }}>
        <Rocket className="w-10 h-10 text-white" />
      </div>

      <h1 className="text-3xl md:text-4xl font-black text-foreground mb-3 tracking-tight">
        ברוך הבא{user?.full_name ? `, ${user.full_name.split(' ')[0]}` : ''}! 🎉
      </h1>
      <p className="text-base md:text-lg text-muted-foreground mb-8 leading-relaxed">
        ניצור עבורך מערכת מקצועית בכמה דקות בלבד.
        <br />
        נעבור יחד על כל ההגדרות החשובות — בקצב שלך.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-8">
        {[
          { icon: Sparkles, text: 'בחירת תוכנית מתאימה', color: '#6366f1' },
          { icon: Zap, text: 'חיבור דומיין ושירותים', color: '#a855f7' },
          { icon: Rocket, text: 'התחלת עבודה מיידית', color: '#ec4899' },
        ].map((item, i) => (
          <div key={i} className="bg-card border border-border rounded-2xl p-4 text-right">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-2"
              style={{ background: `${item.color}15` }}>
              <item.icon className="w-5 h-5" style={{ color: item.color }} />
            </div>
            <p className="text-sm font-semibold text-foreground">{item.text}</p>
          </div>
        ))}
      </div>

      <Button
        onClick={onNext}
        size="lg"
        className="gap-2 px-8 text-base"
        style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)', color: '#fff' }}
      >
        בואו נתחיל
        <Sparkles className="w-4 h-4" />
      </Button>
    </div>
  );
}