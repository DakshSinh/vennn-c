"use client";

import { useProfileStore } from "@/lib/profile-store";
import { InterestSelector } from "@/app/onboarding/components/step-3/interest-selector";

export function ProfileInterests() {
  const interests = useProfileStore((state) => state.interests);
  const setInterests = useProfileStore((state) => state.setInterests);

  return <InterestSelector interests={interests} onChange={setInterests} />;
}
