import { z } from "zod";


const CommitmentLevel = z.enum(["low", "mid", "high"]);

const ResearchRelation = z.object({
  type: z.literal("research"),
  commitment: CommitmentLevel,
});
const StartupRelation = z.object({
  type: z.literal("startup"),
  commitment: CommitmentLevel,
});
const DatingRelation = z.object({
  type: z.literal("dating"),
});

const Relation = z.discriminatedUnion("type", [
  ResearchRelation,
  StartupRelation,
  DatingRelation,
]);

const RelationType = z.enum(["startup", "research", "dating"]);

const INTEREST_MIN_COUNT = 1;
const INTEREST_MAX_COUNT = 3;
const TAG_MIN_COUNT = 3;
const TAG_MAX_COUNT = 10;
const TAG_MIN_LENGTH = 2;
const TAG_MAX_LENGTH = 20;

const TagSchema = z
  .string()
  .min(TAG_MIN_LENGTH, `Tag must be at least ${TAG_MIN_LENGTH} characters`)
  .max(TAG_MAX_LENGTH, `Tag must be at most ${TAG_MAX_LENGTH} characters`)
  .regex(
    /^[A-Za-z]+(?:\s[A-Za-z]+){0,2}$/,
    "Tag can only contain letters and spaces (max 3 words)"
  );

const InterestSchema = z.string().min(1);

const UserOnboardingFormSchema = z.object({
  relations: z
    .array(Relation)
    .min(1, "Please select at least one relation type"),
  tags: z
    .array(TagSchema)
    .min(TAG_MIN_COUNT, `Please add at least ${TAG_MIN_COUNT} tags`)
    .max(TAG_MAX_COUNT, `You can add up to ${TAG_MAX_COUNT} tags`),
  interests: z
    .array(InterestSchema)
    .min(INTEREST_MIN_COUNT, `Please select at least ${INTEREST_MIN_COUNT} interest`)
    .max(INTEREST_MAX_COUNT, `You can select up to ${INTEREST_MAX_COUNT} interests`),
  photo: z.string().optional(),
});

const Step1Schema = z.object({
  relations: z
    .array(Relation)
    .min(1, "Please select at least one relation type"),
});

const Step2Schema = z.object({
  tags: z
    .array(TagSchema)
    .min(TAG_MIN_COUNT, `Please add at least ${TAG_MIN_COUNT} tags`)
    .max(TAG_MAX_COUNT, `You can add up to ${TAG_MAX_COUNT} tags`),
});
const Step3Schema = z.object({
  interests: z
    .array(InterestSchema)
    .min(INTEREST_MIN_COUNT, `Please select at least ${INTEREST_MIN_COUNT} interest`)
    .max(INTEREST_MAX_COUNT, `You can select up to ${INTEREST_MAX_COUNT} interests`),
});
const Step4Schema = z.object({
  photo: z.string().optional(),
});

type RelationType = z.infer<typeof RelationType>;
type CommitmentLevel = z.infer<typeof CommitmentLevel>;
type Relation = z.infer<typeof Relation>;
type OnboardingFormData = z.infer<typeof UserOnboardingFormSchema>;

export {
  UserOnboardingFormSchema,
  Step1Schema,
  Step2Schema,
  Step3Schema,
  Step4Schema,
  RelationType,
  CommitmentLevel,
  Relation,
  INTEREST_MIN_COUNT,
  INTEREST_MAX_COUNT,
  TAG_MIN_COUNT,
  TAG_MAX_COUNT,
  TAG_MIN_LENGTH,
  TAG_MAX_LENGTH,
};

export type {
  OnboardingFormData,
  RelationType as RelationTypeEnum,
  CommitmentLevel as CommitmentLevelEnum,
  Relation as RelationConfig,
};
