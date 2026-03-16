import { z } from "zod/v4";

export const loginSchema = z.object({
  email: z.email("Invalid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

export const registerSchema = z
  .object({
    name: z.string().min(2, "Name must be at least 2 characters"),
    email: z.email("Invalid email address"),
    password: z.string().min(8, "Password must be at least 8 characters"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export const onboardingSchema = z.object({
  businessName: z.string().min(2, "Business name is required"),
  businessType: z.enum([
    "RETAILER",
    "WHOLESALER",
    "RESTAURANT",
    "HOTEL",
    "CONSTRUCTION",
    "MANUFACTURER",
    "SERVICE_PROVIDER",
    "OTHER",
  ]),
  taxId: z.string().optional(),
  island: z.string().min(2, "Select your island"),
  address: z.string().optional(),
  phone: z.string().optional(),
  importFrequency: z.enum([
    "WEEKLY",
    "BIWEEKLY",
    "MONTHLY",
    "QUARTERLY",
    "OCCASIONALLY",
  ]),
  primaryGoods: z.array(z.string()).min(1, "Select at least one category"),
});

export type LoginFormData = z.infer<typeof loginSchema>;
export type RegisterFormData = z.infer<typeof registerSchema>;
export type OnboardingFormData = z.infer<typeof onboardingSchema>;
