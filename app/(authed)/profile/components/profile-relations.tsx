"use client";

import { useProfileStore } from "@/lib/profile-store";
import { RelationTypeSelector } from "@/app/onboarding/components/step-1/relation-type-selector";

export function ProfileRelations() {
  const relations = useProfileStore((state) => state.relations);
  const setRelations = useProfileStore((state) => state.setRelations);

  return <RelationTypeSelector relations={relations} onChange={setRelations} />;
}
