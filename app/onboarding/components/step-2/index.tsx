"use client";

import { useOnboardingStore } from "@/lib/onboarding-store";
import { FormHeader } from "@/components/form/header";
import { TagsForm } from "@/components/form/tags-form";

export function Step2Tags() {
  const tags = useOnboardingStore((state) => state.tags);
  const setTags = useOnboardingStore((state) => state.setTags);

  return (
    <div className="flex flex-col flex-1 min-h-0">
      <div className="shrink-0 pb-4">
        <FormHeader
          title="What's your vibe?"
          description="Select or add some tags that describe your vibe."
          emoji="✨"
        />
      </div>
      <div className="flex-1 min-h-0 flex flex-col">
        <TagsForm tags={tags} onChange={setTags} />
      </div>
    </div>
  );
}
