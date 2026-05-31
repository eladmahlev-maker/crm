import { Check } from 'lucide-react';

export default function OnboardingStepper({ steps, currentStep, completedSteps }) {
  return (
    <div className="w-full px-4 py-4 md:py-6 bg-card border-b border-border">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between gap-1 md:gap-2">
          {steps.map((step, idx) => {
            const isCompleted = completedSteps.includes(step.id);
            const isActive = idx === currentStep;
            const isPast = idx < currentStep;

            return (
              <div key={step.id} className="flex items-center flex-1 min-w-0">
                <div className="flex flex-col items-center gap-1.5 flex-shrink-0">
                  <div
                    className={`w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300 ${
                      isActive
                        ? 'text-white shadow-glow scale-110'
                        : isCompleted || isPast
                        ? 'bg-emerald-500 text-white'
                        : 'bg-muted text-muted-foreground'
                    }`}
                    style={isActive ? { background: 'linear-gradient(135deg, #6366f1, #a855f7)' } : {}}
                  >
                    {isCompleted || isPast ? <Check className="w-4 h-4 md:w-5 md:h-5" /> : idx + 1}
                  </div>
                  <span className={`text-[10px] md:text-xs font-medium text-center hidden sm:block max-w-[80px] truncate ${
                    isActive ? 'text-foreground' : 'text-muted-foreground'
                  }`}>
                    {step.label}
                  </span>
                </div>
                {idx < steps.length - 1 && (
                  <div className={`h-0.5 flex-1 mx-1 md:mx-2 rounded-full transition-all duration-300 ${
                    isPast || isCompleted ? 'bg-emerald-500' : 'bg-muted'
                  }`} />
                )}
              </div>
            );
          })}
        </div>
        <div className="sm:hidden text-center mt-2">
          <p className="text-xs font-semibold text-foreground">{steps[currentStep]?.label}</p>
          <p className="text-[10px] text-muted-foreground">שלב {currentStep + 1} מתוך {steps.length}</p>
        </div>
      </div>
    </div>
  );
}