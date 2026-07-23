import { z } from "zod";
import {
  applicationOptionIds,
  programFamilyIds,
  schoolIds,
} from "@/data/academy";

const optionalText = (maximum: number) =>
  z.union([z.literal(""), z.string().trim().max(maximum)]);

export const academyApplicationSchema = z
  .object({
    fullName: z.string().trim().min(2).max(120),
    email: z.string().trim().email().max(254),
    phone: z
      .string()
      .trim()
      .min(7)
      .max(30)
      .regex(/^[+0-9().\s-]+$/),
    countryRegion: z.string().trim().min(2).max(120),
    city: z.string().trim().min(2).max(120),
    ageEligible: z.literal(true),
    educationalStage: z.enum(applicationOptionIds.educationalStages),
    currentInstitution: optionalText(160),
    graduationStatus: z.enum(applicationOptionIds.graduationStatuses),
    fieldOfStudy: optionalText(160),
    experienceLevel: z.enum(applicationOptionIds.experienceLevels),
    preferredProgram: z.enum(programFamilyIds),
    areasOfInterest: z.array(z.enum(schoolIds)).min(1).max(schoolIds.length),
    weeklyAvailability: z.enum(applicationOptionIds.weeklyAvailability),
    learningMode: z.enum(applicationOptionIds.learningModes),
    englishConfidence: z.enum(applicationOptionIds.englishConfidence),
    motivation: z.string().trim().min(50).max(5_000),
    portfolioUrl: z.union([
      z.literal(""),
      z
        .string()
        .trim()
        .url()
        .max(2_048)
        .refine((value) => {
          try {
            return ["http:", "https:"].includes(new URL(value).protocol);
          } catch {
            return false;
          }
        }),
    ]),
    privacyConsent: z.literal(true),
    processingConsent: z.literal(true),
    website: z.string().max(0),
  })
  .strict();

export type AcademyApplicationValues = z.infer<
  typeof academyApplicationSchema
>;
