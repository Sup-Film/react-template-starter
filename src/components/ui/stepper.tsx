import * as React from "react";
import { cn } from "@/lib/utils";
import { Check } from "lucide-react";

interface StepperProps {
  /** Array of step labels */
  steps: string[];
  /** Current active step (0-indexed) */
  currentStep: number;
  /** Called when a completed step is clicked */
  onStepClick?: (step: number) => void;
  /** Optional className for styling */
  className?: string;
}

interface StepProps {
  label: string;
  stepNumber: number;
  isActive: boolean;
  isCompleted: boolean;
  isClickable: boolean;
  onClick?: () => void;
}

/**
 * Individual step component
 */
function Step({
  label,
  stepNumber,
  isActive,
  isCompleted,
  isClickable,
  onClick,
}: StepProps): React.ReactElement {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={!isClickable}
      className={cn(
        "group flex flex-col items-center gap-2",
        isClickable && "cursor-pointer",
        !isClickable && "cursor-default",
      )}
    >
      {/* Step Circle */}
      <div
        className={cn(
          "flex size-10 items-center justify-center rounded-full border-2 transition-all duration-200",
          isCompleted && "border-admin-primary bg-admin-primary text-white",
          isActive &&
            !isCompleted &&
            "border-admin-primary bg-admin-primary/10 text-admin-primary",
          !isActive &&
            !isCompleted &&
            "border-muted-foreground/30 bg-muted text-muted-foreground",
        )}
      >
        {isCompleted ? (
          <Check className="size-5" />
        ) : (
          <span className="text-sm font-semibold">{stepNumber}</span>
        )}
      </div>

      {/* Step Label */}
      <span
        className={cn(
          "text-xs font-medium uppercase tracking-wider transition-colors",
          isActive || isCompleted ? "text-foreground" : "text-muted-foreground",
        )}
      >
        {label}
      </span>
    </button>
  );
}

/**
 * Horizontal stepper component for multi-step wizards
 *
 * @example
 * ```tsx
 * <Stepper
 *   steps={['Create', 'Configure', 'Review']}
 *   currentStep={1}
 *   onStepClick={(step) => setCurrentStep(step)}
 * />
 * ```
 */
export function Stepper({
  steps,
  currentStep,
  onStepClick,
  className,
}: StepperProps): React.ReactElement {
  return (
    <div className={cn("flex items-center justify-center gap-4", className)}>
      {steps.map((step, index) => {
        const isCompleted = index < currentStep;
        const isActive = index === currentStep;
        const isClickable = isCompleted && !!onStepClick;

        return (
          <React.Fragment key={step}>
            <Step
              label={step}
              stepNumber={index + 1}
              isActive={isActive}
              isCompleted={isCompleted}
              isClickable={isClickable}
              onClick={isClickable ? () => onStepClick?.(index) : undefined}
            />

            {/* Connector Line */}
            {index < steps.length - 1 && (
              <div
                className={cn(
                  "hidden h-0.5 w-16 transition-colors duration-200 sm:block",
                  isCompleted ? "bg-admin-primary" : "bg-muted-foreground/30",
                )}
              />
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
}

export default Stepper;
