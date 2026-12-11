import { z } from "zod";

export const CONTACT_ROLES = [
  "Learner",
  "Instructor",
  "Accompanying driver",
  "Other",
] as const;

export const MESSAGE_MAX = 2000;

export const contactSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  email: z
    .string()
    .trim()
    .email("Enter a valid email address")
    .max(255),
  role: z.enum(CONTACT_ROLES),
  message: z
    .string()
    .trim()
    .min(1, "Message is required")
    .max(MESSAGE_MAX, `Message must be under ${MESSAGE_MAX} characters`),
  // Honeypot: real visitors never fill this in, bots do.
  website: z.string().max(0).optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;
