"use client";

import { useEffect, useRef } from "react";
import { useAppForm } from "@/components/form/hooks";
import { Step2Schema } from "@/schemas";
import { SUGGESTED_TAGS } from "@/lib/constants";

interface TagsFormProps {
  tags: string[];
  onChange: (tags: string[]) => void;
}

export function TagsForm({ tags, onChange }: TagsFormProps) {
  const lastTagsRef = useRef<string[]>(tags);

  const form = useAppForm({
    defaultValues: { tags },
    validators: {
      onChange: Step2Schema,
    },
  });

  // Sync form changes to external state (store)
  useEffect(() => {
    const unsubscribe = form.store.subscribe(() => {
      const currentTags = form.store.state.values.tags;
      // Only update if tags actually changed (deep comparison)
      if (JSON.stringify(currentTags) !== JSON.stringify(lastTagsRef.current)) {
        lastTagsRef.current = currentTags;
        onChange(currentTags);
      }
    });
    return unsubscribe;
  }, [form.store, onChange]);

  return (
    <form.AppField name="tags">
      {(field) => (
        <field.FieldTagInput
          label="Tags"
          placeholder="Be expressive..."
          suggestions={SUGGESTED_TAGS}
        />
      )}
    </form.AppField>
  );
}
