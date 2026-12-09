import { z } from "zod";

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please share your name.")
    .max(100, "That name is a little too long."),
  email: z
    .string()
    .trim()
    .min(1, "An email address is required.")
    .email("Please enter a valid email address."),
  company: z
    .string()
    .trim()
    .max(120, "That company name is a little too long.")
    .optional(),
  projectType: z.enum([
    "Product design",
    "Design engineering",
    "Brand & identity",
    "Creative development",
    "Design partnership",
    "Something else",
  ]),
  budget: z.enum([
    "Not sure yet",
    "Under €10,000",
    "€10,000–€20,000",
    "€20,000–€40,000",
    "€40,000+",
  ]),
  timeline: z
    .string()
    .trim()
    .max(120, "Please keep this short.")
    .optional(),
  message: z
    .string()
    .trim()
    .min(20, "A little more context, please — at least 20 characters.")
    .max(2400, "Please keep the message under 2,400 characters."),
  consent: z
    .boolean()
    .refine((value) => value, "Please confirm you’re happy to be contacted."),
  website: z.string().optional(),
});

export type ContactFormValues = z.infer<typeof contactSchema>;

export const newsletterSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, "An email address is required.")
    .email("Please enter a valid email address."),
});
