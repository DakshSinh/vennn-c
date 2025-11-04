"use client";

import { useEffect } from "react";
import { toast } from "sonner";
import { Save } from "lucide-react";

import { useProfileStore } from "@/lib/profile-store";
import { UserOnboardingFormSchema } from "@/schemas";
import { tryCatch } from "@/lib/try-catch";

import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ProfileRelations } from "./components/profile-relations";
import { ProfileTags } from "./components/profile-tags";
import { ProfileInterests } from "./components/profile-interests";
import { ProfilePhoto } from "./components/profile-photo";

export default function ProfilePage() {
  const relations = useProfileStore((state) => state.relations);
  const tags = useProfileStore((state) => state.tags);
  const interests = useProfileStore((state) => state.interests);
  const photo = useProfileStore((state) => state.photo);
  const hasChanges = useProfileStore((state) => state.hasChanges);
  const isLoading = useProfileStore((state) => state.isLoading);
  const loadProfile = useProfileStore((state) => state.loadProfile);
  const setIsLoading = useProfileStore((state) => state.setIsLoading);
  const resetChanges = useProfileStore((state) => state.resetChanges);

  // Load user profile data on mount
  useEffect(() => {
    const fetchProfile = async () => {
      setIsLoading(true);

      const result = await tryCatch(
        (async () => {
          // TODO: Replace with actual API call
          // const response = await fetch('/api/profile');
          // if (!response.ok) throw new Error('Failed to fetch profile');
          // return await response.json();

          // Simulate API call
          await new Promise((resolve) => setTimeout(resolve, 500));

          // Mock data - replace with actual data
          return {
            relations: [],
            tags: [],
            interests: [],
            photo: undefined,
          };
        })()
      );

      if (result.success && result.data) {
        loadProfile(result.data);
      } else {
        toast.error("Failed to load profile", {
          description: "Please refresh the page to try again.",
        });
      }

      setIsLoading(false);
    };

    fetchProfile();
  }, [loadProfile, setIsLoading]);

  const handleSave = async () => {
    const loadingToast = toast.loading("Saving your profile...");

    const result = await tryCatch(
      (async () => {
        // Validate data
        const validatedData = UserOnboardingFormSchema.parse({
          relations,
          tags,
          interests,
          photo,
        });

        // TODO: Replace with actual API call
        // const response = await fetch('/api/profile', {
        //   method: 'PATCH',
        //   headers: { 'Content-Type': 'application/json' },
        //   body: JSON.stringify(validatedData),
        // });
        //
        // if (!response.ok) {
        //   throw new Error('Failed to update profile');
        // }

        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 1000));

        if (process.env.NODE_ENV === "development") {
          console.log("[Profile] Updated:", validatedData);
        }

        return validatedData;
      })()
    );

    toast.dismiss(loadingToast);

    if (result.success) {
      resetChanges();
      toast.success("Profile updated successfully! 🎉");
    } else {
      toast.error("Failed to update profile", {
        description:
          result.error instanceof Error
            ? result.error.message
            : "Please check your information and try again.",
      });

      if (process.env.NODE_ENV === "development") {
        console.error("[Profile] Update error:", result.error);
      }
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="size-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="container max-w-4xl mx-auto py-8 px-4">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Profile Settings</h1>
          <p className="text-muted-foreground mt-1">
            Update your profile information and preferences
          </p>
        </div>
        <Button
          onClick={handleSave}
          disabled={!hasChanges}
          className="h-10 rounded-lg"
        >
          <Save className="size-4" />
          Save Changes
        </Button>
      </div>

      <Tabs defaultValue="relations" className="w-full">
        <TabsList className="grid w-full grid-cols-4 h-auto p-1">
          <TabsTrigger value="relations" className="data-[state=active]:bg-background">
            Relations
          </TabsTrigger>
          <TabsTrigger value="tags" className="data-[state=active]:bg-background">
            Tags
          </TabsTrigger>
          <TabsTrigger value="interests" className="data-[state=active]:bg-background">
            Interests
          </TabsTrigger>
          <TabsTrigger value="photo" className="data-[state=active]:bg-background">
            Photo
          </TabsTrigger>
        </TabsList>

        <TabsContent value="relations" className="mt-6">
          <ProfileRelations />
        </TabsContent>

        <TabsContent value="tags" className="mt-6">
          <ProfileTags />
        </TabsContent>

        <TabsContent value="interests" className="mt-6">
          <ProfileInterests />
        </TabsContent>

        <TabsContent value="photo" className="mt-6">
          <ProfilePhoto />
        </TabsContent>
      </Tabs>
    </div>
  );
}
