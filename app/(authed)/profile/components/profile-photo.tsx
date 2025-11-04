"use client";

import { useProfileStore } from "@/lib/profile-store";
import { PhotoUpload } from "@/components/form/photo-upload";

export function ProfilePhoto() {
  const photo = useProfileStore((state) => state.photo);
  const setPhoto = useProfileStore((state) => state.setPhoto);

  return <PhotoUpload photo={photo} onChange={setPhoto} />;
}
