import { create } from "zustand";
import type { Relation } from "@/schemas";

interface ProfileState {
  relations: Relation[];
  tags: string[];
  interests: string[];
  photo?: string;
  isLoading: boolean;
  hasChanges: boolean;
}

interface ProfileActions {
  setRelations: (relations: Relation[]) => void;
  setTags: (tags: string[]) => void;
  setInterests: (interests: string[]) => void;
  setPhoto: (photo: string | undefined) => void;
  setIsLoading: (loading: boolean) => void;
  markChanged: () => void;
  resetChanges: () => void;
  loadProfile: (data: Omit<ProfileState, "isLoading" | "hasChanges">) => void;
  reset: () => void;
}

type ProfileStore = ProfileState & ProfileActions;

const initialState: ProfileState = {
  relations: [],
  tags: [],
  interests: [],
  photo: undefined,
  isLoading: false,
  hasChanges: false,
};

export const useProfileStore = create<ProfileStore>()((set) => ({
  ...initialState,

  setRelations: (relations) => set({ relations, hasChanges: true }),

  setTags: (tags) => set({ tags, hasChanges: true }),

  setInterests: (interests) => set({ interests, hasChanges: true }),

  setPhoto: (photo) => set({ photo, hasChanges: true }),

  setIsLoading: (isLoading) => set({ isLoading }),

  markChanged: () => set({ hasChanges: true }),

  resetChanges: () => set({ hasChanges: false }),

  loadProfile: (data) =>
    set({
      ...data,
      hasChanges: false,
      isLoading: false,
    }),

  reset: () => set(initialState),
}));
