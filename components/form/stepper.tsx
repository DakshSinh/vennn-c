import { cn } from "@/lib/utils";

interface StepperProps {
  totalSteps: number;
  currentStep: number;
  className?: string;
}

export function Stepper({ totalSteps, currentStep, className }: StepperProps) {
  const progress = (currentStep / totalSteps) * 100;

  return (
    <div
      className={cn(
        "fixed top-0 left-0 right-0 h-1 bg-muted/50 z-50",
        className
      )}
    >
      <div
        className="h-full bg-primary transition-all duration-500 ease-out"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}
