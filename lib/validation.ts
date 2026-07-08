import { z } from "zod";

export const shippingSchema = z.object({
  fullName: z.string().trim().min(2, "Full name is required"),
  email: z.string().trim().email("Enter a valid email address"),
  street: z.string().trim().min(3, "Street address is required"),
  city: z.string().trim().min(2, "City is required"),
  state: z.string().trim().min(2, "State is required"),
  zip: z
    .string()
    .trim()
    .regex(/^\d{5}(-\d{4})?$/, "Enter a valid ZIP code"),
  country: z.string().trim().min(2, "Country is required"),
});

export type ShippingFormValues = z.infer<typeof shippingSchema>;

const cardNumberSchema = z
  .string()
  .trim()
  .transform((v) => v.replace(/\s+/g, ""))
  .refine((v) => /^\d{13,19}$/.test(v), "Enter a valid card number");

const expirySchema = z
  .string()
  .trim()
  .regex(/^(0[1-9]|1[0-2])\/\d{2}$/, "Use MM/YY format")
  .refine((value) => {
    const [mm, yy] = value.split("/");
    const month = Number(mm);
    const year = 2000 + Number(yy);
    const now = new Date();
    const exp = new Date(year, month, 0, 23, 59, 59);
    return exp >= now;
  }, "Card is expired");

export const paymentSchema = z
  .object({
    cardName: z.string().trim().min(2, "Name on card is required"),
    cardNumber: cardNumberSchema,
    expiry: expirySchema,
    cvv: z
      .string()
      .trim()
      .regex(/^\d{3,4}$/, "Enter a valid CVV"),
    sameAsShipping: z.boolean(),
    billingFullName: z.string().optional(),
    billingStreet: z.string().optional(),
    billingCity: z.string().optional(),
    billingState: z.string().optional(),
    billingZip: z.string().optional(),
    billingCountry: z.string().optional(),
  })
  .superRefine((data, ctx) => {
    if (data.sameAsShipping) return;
    const required: Array<[keyof typeof data, string]> = [
      ["billingFullName", "Billing name is required"],
      ["billingStreet", "Billing street is required"],
      ["billingCity", "Billing city is required"],
      ["billingState", "Billing state is required"],
      ["billingZip", "Billing ZIP is required"],
      ["billingCountry", "Billing country is required"],
    ];
    for (const [key, message] of required) {
      const value = data[key];
      if (typeof value !== "string" || value.trim().length < 2) {
        ctx.addIssue({ code: "custom", message, path: [key] });
      }
    }
    if (
      typeof data.billingZip === "string" &&
      data.billingZip.trim() &&
      !/^\d{5}(-\d{4})?$/.test(data.billingZip.trim())
    ) {
      ctx.addIssue({
        code: "custom",
        message: "Enter a valid billing ZIP",
        path: ["billingZip"],
      });
    }
  });

export type PaymentFormValues = z.infer<typeof paymentSchema>;
