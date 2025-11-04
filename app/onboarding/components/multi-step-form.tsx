"use client";

import { useMemo } from "react";
import { toast } from "sonner";
import { ArrowRight } from "lucide-react";

import {
  useOnboardingStore,
  type OnboardingStep,
} from "@/lib/onboarding-store";

import { Step1Relations } from "./step-1";
import { Step2Tags } from "./step-2";
import { Step3Interests } from "./step-3";
import { Step4Photo } from "./step-4";

import {
  Step1Schema,
  Step2Schema,
  Step3Schema,
  Step4Schema,
  UserOnboardingFormSchema,
} from "@/schemas";

import { tryCatch, tryCatchSync } from "@/lib/try-catch";

import { Button } from "@/components/ui/button";
import { Stepper } from "@/components/form/stepper";

const STEPS: Record<OnboardingStep, React.ComponentType> = {
  1: Step1Relations,
  2: Step2Tags,
  3: Step3Interests,
  4: Step4Photo,
};

const TOTAL_STEPS = 4;

export function MultiStepForm() {
  // Optimize: Combine state and actions in single selector to reduce re-renders
  const { currentStep, relations, tags, interests, photo } = useOnboardingStore(
    (state) => ({
      currentStep: state.currentStep,
      relations: state.relations,
      tags: state.tags,
      interests: state.interests,
      photo: state.photo,
    })
  );

  const { markStepComplete, nextStep, complete } = useOnboardingStore(
    (state) => ({
      markStepComplete: state.markStepComplete,
      nextStep: state.nextStep,
      complete: state.complete,
    })
  );

  // Derive formData inline to avoid SSR hydration issues
  const formData = useMemo(
    () => ({
      relations,
      tags,
      interests,
      photo,
    }),
    [relations, tags, interests, photo]
  );

  const CurrentStepComponent = STEPS[currentStep];

  // Validate current step - memoized to prevent unnecessary schema parsing
  const isCurrentStepValid = useMemo(() => {
    const result = tryCatchSync(() => {
      const schemas: Record<OnboardingStep, () => void> = {
        1: () => {
          Step1Schema.parse({ relations });
        },
        2: () => {
          Step2Schema.parse({ tags });
        },
        3: () => {
          Step3Schema.parse({ interests });
        },
        4: () => {
          Step4Schema.parse({ photo });
        },
      };

      schemas[currentStep]();
      return true;
    });

    return result.data ?? false;
  }, [currentStep, relations, tags, interests, photo]);

  const handleNext = () => {
    if (!isCurrentStepValid) return;

    markStepComplete(currentStep);
    nextStep();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Show loading toast
    const loadingToast = toast.loading("Submitting your profile...");

    const result = await tryCatch(
      (async () => {
        // Validate complete form data
        const validatedData = UserOnboardingFormSchema.parse(formData);

        if (process.env.NODE_ENV === "development") {
          console.log("[Onboarding] Form submitted:", validatedData);
        }

        // TODO: Submit to API
        // const response = await fetch('/api/onboarding', {
        //   method: 'POST',
        //   headers: { 'Content-Type': 'application/json' },
        //   body: JSON.stringify(validatedData),
        // });
        //
        // if (!response.ok) {
        //   throw new Error('Failed to submit onboarding data');
        // }

        // Simulate API call delay in development
        if (process.env.NODE_ENV === "development") {
          await new Promise((resolve) => setTimeout(resolve, 1000));
        }

        return validatedData;
      })()
    );

    // Dismiss loading toast
    toast.dismiss(loadingToast);

    if (result.success) {
      // Mark onboarding as complete
      complete();

      // Show success message
      toast.success("Profile created successfully! 🎉", {
        description: "Welcome to Vennn!",
      });

      // TODO: Redirect to main app
      // router.push('/dashboard');
    } else {
      // Show error message
      toast.error("Failed to submit profile", {
        description:
          result.error instanceof Error
            ? result.error.message
            : "Please check your information and try again.",
      });

      if (process.env.NODE_ENV === "development") {
        console.error("[Onboarding] Submission error:", result.error);
      }
    }
  };

  const isLastStep = currentStep === TOTAL_STEPS;

  return (
    <>
      {/* Step indicator */}
      <Stepper totalSteps={TOTAL_STEPS} currentStep={currentStep} />

      <form onSubmit={handleSubmit} className="flex flex-col h-full" noValidate>
        {/* Current step content */}
        <CurrentStepComponent />

        {/* Navigation button */}
        <div className="shrink-0 pt-4 pb-safe">
          {isLastStep ? (
            <Button
              type="submit"
              disabled={!isCurrentStepValid}
              className="w-full h-12 rounded-xl transition-all duration-200"
            >
              Complete
            </Button>
          ) : (
            <Button
              type="button"
              onClick={handleNext}
              disabled={!isCurrentStepValid}
              className="w-full h-12 rounded-xl transition-all duration-200"
            >
              Continue
              <ArrowRight className="size-4 stroke-[2.5]" />
            </Button>
          )}
        </div>
      </form>
    </>
  );
}
