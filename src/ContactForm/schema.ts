import { z } from "zod";

export const contactFormSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  email: z.string().email("Invalid email address"),
  queryType: z
    .union([z.literal(""), z.literal("general"), z.literal("support")])
    .refine((val) => val !== "", {
      message: "Query type is required",
    }),
  message: z.string().min(1, "Message is required"),
  consent: z
    .boolean()
    .refine((val) => val === true, "You must consent to being contacted"),
});

export type ContactFormValues = z.input<typeof contactFormSchema>;

export const defaultValues: ContactFormValues = {
  firstName: "",
  lastName: "",
  email: "",
  queryType: "",
  message: "",
  consent: false,
};
