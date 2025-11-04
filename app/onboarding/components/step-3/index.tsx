"use client";

import { useOnboardingStore } from "@/lib/onboarding-store";
import { InterestSelector } from "./interest-selector";
import { FormHeader } from "@/components/form/header";

export function Step3Interests() {
  const interests = useOnboardingStore((state) => state.interests);
  const setInterests = useOnboardingStore((state) => state.setInterests);

  return (
    <div className="flex flex-col flex-1 min-h-0">
      <div className="shrink-0 pb-4">
        <FormHeader
          title="What are your interests?"
          description="Select 1-3 areas you're passionate about"
          emoji="💡"
        />
      </div>

      <div className="flex-1 min-h-0">
        <InterestSelector
          interests={interests}
          onChange={setInterests}
        />
      </div>
    </div>
  );
}
