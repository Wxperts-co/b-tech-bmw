import { z } from "zod";

const baseFormFields = {
  name: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(120, "Full name is too long."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(160, "Email address is too long."),
  phone: z
    .string()
    .trim()
    .refine(
      (val) => val.replace(/\D/g, "").length >= 7,
      "Please enter a valid phone number."
    ),
  service: z
    .string()
    .trim()
    .min(1, "Please select a service.")
    .max(160, "Selected service is invalid."),
  website: z.string().optional().default(""),
  captchaAnswer: z
    .string()
    .trim()
    .min(1, "Please solve the math captcha."),
  captchaToken: z
    .string()
    .min(1, "Captcha is still loading. Please try again."),
};

export const contactFormSchema = z.object({
  ...baseFormFields,
  message: z
    .string()
    .trim()
    .min(3, "Please enter a message (at least 3 characters).")
    .max(200, "Message must be 200 characters or fewer."),
});

export const appointmentFormSchema = z.object({
  ...baseFormFields,
  model: z
    .string()
    .trim()
    .min(1, "Please enter your BMW model.")
    .max(120, "BMW model is too long."),
  date: z
    .string()
    .trim()
    .min(1, "Please select a preferred service date."),
  time: z
    .string()
    .trim()
    .min(1, "Please select a preferred time."),
  details: z
    .string()
    .trim()
    .max(200, "Additional details must be 200 characters or fewer.")
    .optional()
    .default(""),
});

export type ContactFormInput = z.infer<typeof contactFormSchema>;
export type AppointmentFormInput = z.infer<typeof appointmentFormSchema>;
