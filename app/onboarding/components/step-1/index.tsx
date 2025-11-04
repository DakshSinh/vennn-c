"use client";

import { useOnboardingStore } from "@/lib/onboarding-store";
import { RelationTypeSelector } from "./relation-type-selector";
import { FormHeader } from "@/components/form/header";

export function Step1Relations() {
  const relations = useOnboardingStore((state) => state.relations);
  const setRelations = useOnboardingStore((state) => state.setRelations);

  return (
    <div className="flex flex-col flex-1 min-h-0">
      <div className="shrink-0 pb-4">
        <FormHeader
          title="What are you looking for?"
          description="Select at least one area you're into and how much you're into it"
          emoji="🔍"
        />
      </div>

      <div className="flex-1 min-h-0">
        <RelationTypeSelector
          relations={relations}
          onChange={setRelations}
        />
      </div>
    </div>
  );
}
