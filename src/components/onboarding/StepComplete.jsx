import { useEffect } from 'react';
import { CheckCircle, Rocket, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';

export default function StepComplete({ businessName, skippedSteps }) {
  const navigate = useNavigate();

  useEffect(() => {
    // Trigger celebration animation could go here
  }, []);

  return (
    <div className="max-w-2xl mx-auto text-center py-8">
      <div className="w-24 h-24 mx-auto mb-6 rounded-full flex items-center justify-center shadow-glow animate-glow-pulse"
        style={{ background: 'linear-gradient(135deg, #10b981, #6366f1)' }}>
        <CheckCircle className="w-12 h-12 text-white" strokeWidth={2.5} />
      </div>

      <h1 className="text-3xl md:text-4xl font-black text-foreground mb-3 tracking-tight">
        מצוין! הכל מוכן 🎊
      </h1>
      <p className="text-base md:text-lg text-muted-foreground mb-6 leading-relaxed">
        {businessName ? `${businessName} ` : 'המערכת '} מוגדרת ומוכנה לעבודה.
        <br />
        עכשיו אפשר להתחיל לבנות אתרים, לאסוף לידים ולגדל את העסק.
      </p>

      {skippedSteps?.length > 0 && (
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 mb-6 text-right">
          <p className="text-sm font-semibold text-amber-900 mb-2">⚠️ דילגת על שלבים:</p>
          <p className="text-xs text-amber-800">
            תוכל להשלים אותם בכל עת דרך תפריט ההגדרות
          </p>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-8">
        {[
          { label: 'בנה אתר ראשי', path: '/websites', emoji: '🌐' },
          { label: 'הוסף לידים', path: '/leads', emoji: '👥' },
          { label: 'צור דף נחיתה', path: '/landing-pages', emoji: '🎯' },
        ].map((action, i) => (
          <button
            key={i}
            onClick={() => navigate(action.path)}
            className="bg-card border border-border rounded-2xl p-4 hover:border-primary hover:shadow-card-hover transition-all duration-200 text-right"
          >
            <div className="text-2xl mb-2">{action.emoji}</div>
            <p className="text-sm font-semibold text-foreground">{action.label}</p>
          </button>
        ))}
      </div>

      <Button
        onClick={() => navigate('/dashboard')}
        size="lg"
        className="gap-2 px-8 text-base"
        style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)', color: '#fff' }}
      >
        <Rocket className="w-4 h-4" />
        כניסה לדשבורד
        <ArrowLeft className="w-4 h-4" />
      </Button>
    </div>
  );
}