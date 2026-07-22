import { z } from "zod";

const honeypotField = z.string().max(0, { message: "Invalid submission" });

export const signInSchema = z.object({
  email: z.string().email("Enter a valid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
  remember: z.boolean().optional(),
});

export const signUpSchema = z
  .object({
    fullName: z.string().min(2, "Enter your full name"),
    email: z.string().email("Enter a valid email address"),
    password: z
      .string()
      .min(10, "Use at least 10 characters")
      .regex(/[A-Z]/, "Include an uppercase letter")
      .regex(/[a-z]/, "Include a lowercase letter")
      .regex(/[0-9]/, "Include a number"),
    confirmPassword: z.string(),
    country: z.string().min(2, "Select a country or region"),
    language: z.string().min(2, "Select a preferred language"),
    acceptTerms: z.literal(true, {
      message: "You must accept the terms to continue",
    }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export const contactSchema = z.object({
  name: z.string().min(2, "Enter your name"),
  email: z.string().email("Enter a valid work email"),
  organization: z.string().optional(),
  role: z.string().optional(),
  region: z.string().min(2, "Select a region"),
  enquiryType: z.enum([
    "general",
    "partnership",
    "developer",
    "enterprise",
    "press",
    "careers",
    "nova-updates",
  ]),
  message: z.string().min(20, "Please provide a bit more detail"),
  consent: z.literal(true, {
    message: "Consent is required to contact you",
  }),
  website: honeypotField,
});

export const developerInterestSchema = z.object({
  name: z.string().min(2, "Enter your name"),
  email: z.string().email("Enter a valid email address"),
  expertise: z.string().min(2, "Describe your area of expertise"),
  companyOrProject: z.string().min(2, "Enter a company or project name"),
  interest: z.string().min(20, "Please share a bit more about your interest"),
  consent: z.literal(true, {
    message: "Consent is required to contact you",
  }),
  website: honeypotField,
});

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

export const newsletterSchema = z.object({
  email: z.string().email("Enter a valid email address"),
  consent: z.literal(true, {
    message: "Consent is required to subscribe",
  }),
  website: honeypotField,
});

export type SignInValues = z.infer<typeof signInSchema>;
export type SignUpValues = z.infer<typeof signUpSchema>;
export type ContactValues = z.infer<typeof contactSchema>;
export type DeveloperInterestValues = z.infer<typeof developerInterestSchema>;
export type TalentNetworkValues = z.infer<typeof talentNetworkSchema>;
export type NewsletterValues = z.infer<typeof newsletterSchema>;
