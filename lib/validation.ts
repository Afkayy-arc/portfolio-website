import * as z from "zod";

export const contactFormSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().toLowerCase().max(255).pipe(z.email()),
  message: z.string().trim().min(10).max(5000),
});

export type ContactFormData = z.infer<typeof contactFormSchema>;
