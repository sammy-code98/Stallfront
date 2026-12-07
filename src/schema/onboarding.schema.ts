/**
 * Validation for each onboarding step. The API stores each section as an
 * opaque record, so these schemas are the source of truth for its shape.
 */
import { z } from "zod";
import { Upload } from "@/api/contracts";

const optionalUpload = Upload.nullable();
const requiredUpload = (message: string) =>
  Upload.nullable().refine((v) => Boolean(v), { message });

const required = (message: string) => z.string().trim().min(1, message);

const yesNo = z.enum(["yes", "no"], {
  errorMap: () => ({ message: "Choose yes or no" }),
});

const phone = z
  .string()
  .trim()
  .refine((v) => /^(\+?234|0)[789][01]\d{8}$/.test(v.replace(/[\s-]/g, "")), {
    message: "Enter a Nigerian phone number, like 0803 123 4567",
  });

const email = z
  .string()
  .trim()
  .email("Enter a valid email address, like you@example.com");

const optionalUrl = z
  .string()
  .trim()
  .url("Enter the full address, starting with https://")
  .or(z.literal(""));

const address = {
  street: required("Enter the street address"),
  city: required("Enter the city or town"),
  state: required("Choose a state"),
  postalCode: z
    .string()
    .trim()
    .regex(/^\d{6}$/, "Nigerian postcodes have 6 digits")
    .or(z.literal("")),
};

// ─── About you ───────────────────────────────────────────────────────────────

export const PersonalDetailsSchema = z.object({
  photo: optionalUpload,
  nationality: required("Enter your nationality"),
  dateOfBirth: required("Enter your date of birth").refine(
    (v) => {
      const adult = new Date();
      adult.setFullYear(adult.getFullYear() - 18);
      return new Date(v) <= adult;
    },
    { message: "You must be 18 or older to sell on Stallfront" },
  ),
  gender: required("Choose an option"),
});

export const HomeAddressSchema = z.object(address);

export const IdentitySchema = z.object({
  idType: required("Choose the type of ID"),
  idNumber: required("Enter the number on your ID"),
  idFront: requiredUpload("Upload the front of your ID"),
  idBack: optionalUpload,
  selfie: optionalUpload,
});

// ─── Your business ───────────────────────────────────────────────────────────

export const BusinessDetailsSchema = z.object({
  logo: optionalUpload,
  businessName: z.string().trim().min(2, "Enter the registered business name"),
  businessType: required("Choose how the business is registered"),
  businessCat: required("Choose what the business sells"),
  businessDesc: z.string().trim().max(300, "Keep it under 300 characters"),
});

export const BusinessContactSchema = z.object({
  phoneNumber: phone,
  emailAddress: email,
  website: optionalUrl,
  socialMedia: z.string().trim(),
});

export const BusinessAddressSchema = z.object(address);

export const BusinessRegistrationSchema = z.object({
  bizRegNumber: z
    .string()
    .trim()
    .regex(
      /^(RC|BN|IT)?\s?\d{4,8}$/i,
      "Enter your CAC number, like RC 1234567",
    ),
  taxIdNumber: z
    .string()
    .trim()
    .regex(/^\d{8}-?\d{4}$|^\d{10}$/, "Enter your TIN, like 12345678-0001"),
  registrationDoc: optionalUpload,
  role: required("Choose your role"),
  soleOwner: yesNo,
  confirmed: z.literal(true, {
    errorMap: () => ({ message: "Confirm this to continue" }),
  }),
});

// ─── Your store ──────────────────────────────────────────────────────────────

export const StoreInfoSchema = z.object({
  logo: optionalUpload,
  storeName: z.string().trim().min(2, "Enter your store's name"),
  storeDesc: z
    .string()
    .trim()
    .min(20, "Write at least a sentence about what you sell")
    .max(300, "Keep it under 300 characters"),
  storeCat: required("Choose a category"),
});

export const StoreContactSchema = z.object({
  storePhone: phone,
  storeEmail: email,
  ...address,
  map: optionalUrl,
});

export const StoreTaxSchema = z
  .object({
    needsNafdac: yesNo,
    nafDacReg: z.string().trim(),
    nafdacDoc: optionalUpload,
    chargesVat: yesNo,
  })
  .superRefine((value, ctx) => {
    if (
      value.needsNafdac === "yes" &&
      !/^[A-Z0-9][A-Z0-9-]{3,}$/i.test(value.nafDacReg)
    ) {
      ctx.addIssue({
        code: "custom",
        path: ["nafDacReg"],
        message: "Enter your NAFDAC registration number, like A1-1234",
      });
    }
  });

export const PaymentSchema = z.object({
  bankName: required("Choose your bank"),
  bankAcct: z
    .string()
    .trim()
    .regex(/^\d{10}$/, "Account numbers have 10 digits"),
  bankAcctName: z.string().trim().min(2, "Enter the name on the account"),
});

export const ShippingSchema = z.object({
  processTime: required("Choose how quickly you dispatch"),
  deliveryArea: required("Choose where you deliver"),
  returns: required("Choose a returns policy"),
});

export type PersonalDetailsSchema = z.infer<typeof PersonalDetailsSchema>;
export type HomeAddressSchema = z.infer<typeof HomeAddressSchema>;
export type IdentitySchema = z.infer<typeof IdentitySchema>;
export type BusinessDetailsSchema = z.infer<typeof BusinessDetailsSchema>;
export type BusinessContactSchema = z.infer<typeof BusinessContactSchema>;
export type BusinessAddressSchema = z.infer<typeof BusinessAddressSchema>;
export type BusinessRegistrationSchema = z.infer<
  typeof BusinessRegistrationSchema
>;
export type StoreInfoSchema = z.infer<typeof StoreInfoSchema>;
export type StoreContactSchema = z.infer<typeof StoreContactSchema>;
export type StoreTaxSchema = z.infer<typeof StoreTaxSchema>;
export type PaymentSchema = z.infer<typeof PaymentSchema>;
export type ShippingSchema = z.infer<typeof ShippingSchema>;
