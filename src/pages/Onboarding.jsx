import { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { Zap, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import OnboardingStepper from '@/components/onboarding/OnboardingStepper';
import StepWelcome from '@/components/onboarding/StepWelcome';
import StepPlanSelection from '@/components/onboarding/StepPlanSelection';
import StepBusinessDetails from '@/components/onboarding/StepBusinessDetails';
import StepDomain from '@/components/onboarding/StepDomain';
import StepResend from '@/components/onboarding/StepResend';
import StepWhatsApp from '@/components/onboarding/StepWhatsApp';
import StepComplete from '@/components/onboarding/StepComplete';

const STEPS = [
  { id: 'welcome', label: 'ברוך הבא' },
  { id: 'plan', label: 'תוכנית' },
  { id: 'business', label: 'פרטי עסק' },
  { id: 'domain', label: 'דומיין' },
  { id: 'resend', label: 'מיילים' },
  { id: 'whatsapp', label: 'וואטסאפ' },
  { id: 'complete', label: 'סיום' },
];

export default function Onboarding() {
  const [currentStep, setCurrentStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState([]);
  const [skippedSteps, setSkippedSteps] = useState([]);
  const [stateId, setStateId] = useState(null);
  const [user, setUser] = useState(null);
  const [businessName, setBusinessName] = useState('');
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    (async () => {
      try {
        const me = await base44.auth.me();
        setUser(me);
        const states = await base44.entities.OnboardingState.list();
        if (states?.[0]) {
          setStateId(states[0].id);
          if (states[0].is_completed) {
            navigate('/dashboard');
            return;
          }
          setCurrentStep(states[0].current_step || 0);
          setCompletedSteps(states[0].completed_steps || []);
          setSkippedSteps(states[0].skipped_steps || []);
        } else {
          const created = await base44.entities.OnboardingState.create({
            current_step: 0,
            completed_steps: [],
            skipped_steps: [],
            is_completed: false,
          });
          setStateId(created.id);
        }
      } catch (e) {
        console.error(e);
      }
      setLoading(false);
    })();
  }, [navigate]);

  const persistState = async (updates) => {
    if (!stateId) return;
    await base44.entities.OnboardingState.update(stateId, updates);
  };

  const goToStep = async (newStep, opts = {}) => {
    const stepId = STEPS[currentStep].id;
    const newCompleted = opts.skip
      ? completedSteps
      : Array.from(new Set([...completedSteps, stepId]));
    const newSkipped = opts.skip
      ? Array.from(new Set([...skippedSteps, stepId]))
      : skippedSteps;

    setCompletedSteps(newCompleted);
    setSkippedSteps(newSkipped);
    setCurrentStep(newStep);

    if (newStep >= STEPS.length - 1) {
      await persistState({
        current_step: newStep,
        completed_steps: newCompleted,
        skipped_steps: newSkipped,
        is_completed: true,
        completed_at: new Date().toISOString(),
      });
    } else {
      await persistState({
        current_step: newStep,
        completed_steps: newCompleted,
        skipped_steps: newSkipped,
      });
    }
  };

  const handleNext = () => goToStep(currentStep + 1);
  const handleBack = () => setCurrentStep(s => Math.max(0, s - 1));
  const handleSkip = () => goToStep(currentStep + 1, { skip: true });

  const handleClose = async () => {
    if (confirm('האם לצאת מהאשף? תוכל להמשיך מהיכן שעצרת מאוחר יותר.')) {
      navigate('/dashboard');
    }
  };

  // Load business name for completion screen
  useEffect(() => {
    if (currentStep === STEPS.length - 1) {
      base44.entities.BusinessProfile.list().then(p => {
        if (p?.[0]?.business_name) setBusinessName(p[0].business_name);
      });
    }
  }, [currentStep]);

  if (loading) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-background">
        <div className="w-10 h-10 border-4 border-primary/20 border-t-primary rounded-full animate-spin"></div>
      </div>
    );
  }

  const renderStep = () => {
    switch (STEPS[currentStep].id) {
      case 'welcome':
        return <StepWelcome onNext={handleNext} user={user} />;
      case 'plan':
        return <StepPlanSelection onNext={handleNext} onBack={handleBack} />;
      case 'business':
        return <StepBusinessDetails onNext={handleNext} onBack={handleBack} user={user} />;
      case 'domain':
        return <StepDomain onNext={handleNext} onBack={handleBack} onSkip={handleSkip} />;
      case 'resend':
        return <StepResend onNext={handleNext} onBack={handleBack} onSkip={handleSkip} />;
      case 'whatsapp':
        return <StepWhatsApp onNext={handleNext} onBack={handleBack} onSkip={handleSkip} />;
      case 'complete':
        return <StepComplete businessName={businessName} skippedSteps={skippedSteps} />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background" dir="rtl">
      {/* Header */}
      <div className="bg-card border-b border-border">
        <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center shadow-glow"
              style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)' }}>
              <Zap className="w-4 h-4 text-white" strokeWidth={2.5} />
            </div>
            <div>
              <p className="text-sm font-bold text-foreground">אשף ההתחלה</p>
              <p className="text-[10px] text-muted-foreground">הגדרת המערכת לעסק</p>
            </div>
          </div>
          {currentStep < STEPS.length - 1 && (
            <button
              onClick={handleClose}
              className="p-2 text-muted-foreground hover:text-foreground transition-colors rounded-lg hover:bg-muted/50"
              title="סגור"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Stepper */}
      <OnboardingStepper steps={STEPS} currentStep={currentStep} completedSteps={completedSteps} />

      {/* Content */}
      <div className="px-4 py-6 md:py-10">
        {renderStep()}
      </div>
    </div>
  );
}