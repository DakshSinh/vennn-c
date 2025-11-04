"use client";

import { useOnboardingStore } from "@/lib/onboarding-store";
import { FormHeader } from "@/components/form/header";
import { PhotoUpload } from "@/components/form/photo-upload";

export function Step4Photo() {
  const photo = useOnboardingStore((state) => state.photo);
  const setPhoto = useOnboardingStore((state) => state.setPhoto);

  return (
    <div className="flex flex-col flex-1 min-h-0">
      <div className="shrink-0 pb-4">
        <FormHeader
          title="Add your photo"
          description="Upload a photo so others can recognize you"
          emoji="📸"
        />
      </div>

      <div className="flex-1 min-h-0 overflow-y-auto scrollbar-hide p-1">
        <div className="pb-1 min-h-full">
          <PhotoUpload photo={photo} onChange={setPhoto} />
        </div>
      </div>
    </div>
  );
}
