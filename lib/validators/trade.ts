import { z } from "zod/v4";

export const tradeCalculationSchema = z.object({
  productDescription: z
    .string()
    .min(2, "Product description is required")
    .max(500, "Description too long"),
  hsCode: z.string().min(4, "Select an HS code"),
  quantity: z.number().int().positive("Quantity must be at least 1"),
  unitValue: z.number().positive("Unit value must be greater than 0"),
  originCountry: z.string().min(2, "Select an origin country"),
  originPort: z.string().min(2, "Select an origin port"),
  destinationIsland: z.string().min(2, "Select a destination island"),
  weightKg: z.number().positive().optional(),
  volumeCBM: z.number().positive().optional(),
});

export type TradeCalculationFormData = z.infer<typeof tradeCalculationSchema>;

export const hsCodeSearchSchema = z.object({
  q: z.string().min(1).max(100),
});
