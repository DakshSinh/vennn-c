import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Relation } from "@/schemas";

export type OnboardingStep = 1 | 2 | 3 | 4;

interface StepStatus {
  1: boolean;
  2: boolean;
  3: boolean;
  4: boolean;
}

interface OnboardingState {
  currentStep: OnboardingStep;
  completedSteps: StepStatus;
  relations: Relation[];
  tags: string[];
  interests: string[];
  photo?: string;
}

interface OnboardingActions {
  setRelations: (relations: Relation[]) => void;
  setTags: (tags: string[]) => void;
  setInterests: (interests: string[]) => void;
  setPhoto: (photo: string | undefined) => void;
  nextStep: () => void;
  previousStep: () => void;
  goToStep: (step: OnboardingStep) => void;
  markStepComplete: (step: OnboardingStep) => void;
  reset: () => void;
  complete: () => void;
}

type OnboardingStore = OnboardingState & OnboardingActions;

const initialState: OnboardingState = {
  currentStep: 1,
  completedSteps: { 1: false, 2: false, 3: false, 4: false },
  relations: [],
  tags: [],
  interests: [],
  photo: undefined,
};

export const useOnboardingStore = create<OnboardingStore>()(
  persist(
    (set) => ({
      ...initialState,
      
      setRelations: (relations) => set({ relations }),
      setTags: (tags) => set({ tags }),
      setInterests: (interests) => set({ interests }),
      setPhoto: (photo) => set({ photo }),
      
      nextStep: () => set((state) => ({
        currentStep: Math.min(state.currentStep + 1, 4) as OnboardingStep,
      })),
      
      previousStep: () => set((state) => ({
        currentStep: Math.max(state.currentStep - 1, 1) as OnboardingStep,
      })),
      
      goToStep: (step) => set({ currentStep: step }),
      
      markStepComplete: (step) => set((state) => ({
        completedSteps: { ...state.completedSteps, [step]: true },
      })),
      
      reset: () => set(initialState),
      
      complete: () => {
        set({
          completedSteps: { 1: true, 2: true, 3: true, 4: true },
        });
        // Clear persisted state on completion
        useOnboardingStore.persist.clearStorage();
      },
    }),
    {
      name: "onboarding-state",
    }
  )
);
