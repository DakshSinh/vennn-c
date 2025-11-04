"use client";

import { useProfileStore } from "@/lib/profile-store";
import { TagsForm } from "@/components/form/tags-form";

export function ProfileTags() {
  const tags = useProfileStore((state) => state.tags);
  const setTags = useProfileStore((state) => state.setTags);

  return <TagsForm tags={tags} onChange={setTags} />;
}
