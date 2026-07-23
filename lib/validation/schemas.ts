import { z } from "zod";
import { contactCategoryIds } from "@/data/contact";
import { locales } from "@/lib/i18n/config";

const honeypotField = z.string().max(0, { message: "Invalid submission" });

export const contactSchema = z
  .object({
    name: z.string().trim().min(2).max(120),
    email: z.string().trim().email().max(254),
    organization: z.string().trim().max(160),
    role: z.string().trim().max(120),
    region: z.string().trim().min(2).max(120),
    enquiryType: z.enum(contactCategoryIds),
    message: z.string().trim().min(20).max(5_000),
    consent: z.literal(true),
    locale: z.enum(locales),
    website: honeypotField,
  })
  .strict();

export const talentNetworkSchema = z.object({
  name: z.string().min(2, "Enter your name"),
  email: z.string().email("Enter a valid email address"),
  discipline: z.string().min(2, "Select or describe a discipline"),
  location: z.string().optional(),
  link: z.union([z.literal(""), z.string().url("Enter a valid URL")]).optional(),
  message: z.string().min(20, "Please provide a bit more detail"),
  consent: z.literal(true, {
    message: "Consent is required to contact you",
  }),
  website: honeypotField,
});

export type ContactValues = z.infer<typeof contactSchema>;
export type TalentNetworkValues = z.infer<typeof talentNetworkSchema>;
