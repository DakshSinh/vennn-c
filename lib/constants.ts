import {
  Code2,
  Palette,
  Rocket,
  Megaphone,
  Video,
  Gamepad2,
  Dumbbell,
  HandHeart,
  FlaskConical,
  type LucideIcon,
} from "lucide-react";

export interface InterestItem {
  readonly id: string;
  readonly label: string;
  readonly icon: LucideIcon;
  readonly description: string;
}

export const INTERESTS: readonly InterestItem[] = [
  {
    id: "technical",
    label: "Technical & Analytical",
    icon: Code2,
    description: "Code, data, problem-solving",
  },
  {
    id: "creative",
    label: "Creative & Design",
    icon: Palette,
    description: "Art, design, creativity",
  },
  {
    id: "business",
    label: "Business & Strategy",
    icon: Rocket,
    description: "Entrepreneurship, growth, marketing",
  },
  {
    id: "communication",
    label: "Communication",
    icon: Megaphone,
    description: "Networking, presenting",
  },
  {
    id: "content",
    label: "Content & Media",
    icon: Video,
    description: "Video, writing, storytelling",
  },
  {
    id: "gaming",
    label: "Gaming & Esports",
    icon: Gamepad2,
    description: "Gaming, competition",
  },
  {
    id: "wellness",
    label: "Health & Wellness",
    icon: Dumbbell,
    description: "Fitness, mindfulness",
  },
  {
    id: "social_impact",
    label: "Social Impact",
    icon: HandHeart,
    description: "Community, change",
  },
  {
    id: "science",
    label: "Science & Research",
    icon: FlaskConical,
    description: "STEM, experiments, academic work",
  },
] as const;

export const SUGGESTED_TAGS: readonly string[] = [
  "energetic",
  "outgoing",
  "low key",
  "spontaneous",
  "optimistic",
  "introverted",
  "adventurous",
  "chill",
  "minimalist",
  "coffee connoisseur",
  "gym rat",
] as const;

export const MAX_PHOTO_SIZE = 5 * 1024 * 1024; // 5MB
export const ACCEPTED_IMAGE_TYPES = "image/jpeg,image/jpg,image/png" as const;
export const ACCEPTED_IMAGE_EXTENSIONS = ["jpg", "jpeg", "png"] as const;
