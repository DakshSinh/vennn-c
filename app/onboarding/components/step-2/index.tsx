"use client";

import { useEffect } from "react";
import { useOnboardingStore } from "@/lib/onboarding-store";
import { FormHeader } from "@/components/form/header";
import { useAppForm } from "@/components/form/hooks";
import { Step2Schema } from "@/schemas";
import { SUGGESTED_TAGS } from "@/lib/constants";

function TagsFormContent() {
  const tags = useOnboardingStore((state) => state.tags);
  const setTags = useOnboardingStore((state) => state.setTags);

  const form = useAppForm({
    defaultValues: { tags },
    validators: {
      onChange: Step2Schema,
    },
  });

  // Sync form changes to store
  useEffect(() => {
    const unsubscribe = form.store.subscribe(() => {
      const currentTags = form.store.state.values.tags;
      if (currentTags !== tags) {
        setTags(currentTags);
      }
    });
    return unsubscribe;
  }, [form.store, tags, setTags]);

  return (
    <div className="flex-1 min-h-0 flex flex-col">
      <form.AppField name="tags">
        {(field) => (
          <field.FieldTagInput
            label="Tags"
            placeholder="Be expressive..."
            suggestions={SUGGESTED_TAGS}
          />
        )}
      </form.AppField>
    </div>
  );
}

export function Step2Tags() {
  return (
    <div className="flex flex-col flex-1 min-h-0">
      <div className="shrink-0 pb-4">
        <FormHeader
          title="What's your vibe?"
          description="Select or add some tags that describe your vibe."
          emoji="✨"
        />
      </div>
      <TagsFormContent />
    </div>
  );
}
