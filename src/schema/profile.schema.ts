import { z } from "zod";

export const PersonalDetSchema = z.object({
  //add profileImage schema,
  nationality: z.string().min(1, { message: "Nationality is required" }),
  dateOfBirth: z.string().min(1, { message: "Date of birth is required" }),
  gender: z.string().min(1, { message: "Gender is required" }),
});

export const AddressInfoSchema = z.object({
  residence: z.string().min(1, { message: "Residence is required" }),
  street: z.string().min(1, { message: "Street is required" }),
  state: z.string().min(1, { message: "State is required" }),
  city: z.string().min(1, { message: "City is required" }),
  postalCode: z.string().min(1, { message: "Postal code is required" }),
});

export const IdVerificationSchema = z.object({
  idType: z.string().min(1, { message: "Id type is required" }),
  idNumber: z.string().min(1, { message: "Id number is required" }),
  //add schema for front,back and selfie images
});

export const BusinessDetailSchema = z.object({
  //businessLogo
  businessName: z.string().min(1, { message: "Business Name is required" }),
  businessType: z.string().min(1, { message: "Business Type is required" }),
  businessCat: z.string().min(1, { message: "Business Category is required" }),
  businessDesc: z.string().trim(),
});

export const BusinessContactInfoSchema = z.object({
  phoneNumber: z
    .string({ message: "Phone Number is required" })
    .min(8, { message: "Enter a valid phone number" }),
  emailAddress: z
    .string({ message: "Email is required" })
    .email({ message: "Incorrect email format" }),
  website: z
    .string()
    .url({ message: "Enter a valid URL, e.g. https://example.com" })
    .or(z.literal("")),
  socialMedia: z
    .string()
    .min(1, { message: "Business Social media is required" }),
});

export const BusinessAddressSchema = z.object({
  incorporationCountry: z
    .string()
    .min(1, { message: "Country of Incorporation is required" }),
  streetAddress: z.string().min(1, { message: "Street is required" }),
  state: z.string().min(1, { message: "State is required" }),
  city: z.string().min(1, { message: "City is required" }),
  postalCode: z.string().min(1, { message: "Postal code is required" }),
});

export const BusinessRegistrationSchema = z.object({
  taxIdNumber: z.string().min(1, { message: "Tax Id Number is required" }),
  bizRegNumber: z
    .string()
    .min(1, { message: "Registration Number is required" }),
  //bizRegdoc
  role: z.string().min(1, { message: "Role is required" }),
  // beneficiary: z.string().min(1, { message: "beneficiary is required" }),
  // confirmation: z.boolean({ message: "confirmation is required" }),
});

export const StoreInfoSchema = z.object({
  // logo
  // isSameAsBiz
  storeName: z.string().min(1, { message: "Store Name is required" }),
  storeDesc: z.string().min(1, { message: "Store Description is required" }),
  storeCat: z.string().min(1, { message: "Store Category is required" }),
});

export const StoreContactInfoSchema = z.object({
  storePhone: z
    .string({ message: "Phone Number is required" })
    .min(8, { message: "Enter a valid phone number" }),
  storeEmail: z
    .string({ message: "Email is required" })
    .email({ message: "Incorrect email format" }),
  street: z.string().min(1, { message: "Street is required" }),
  state: z.string().min(1, { message: "State is required" }),
  city: z.string().min(1, { message: "City is required" }),
  postalCode: z.string().min(1, { message: "Postal code is required" }),
  map: z.string().url({ message: "Enter a valid map link" }).or(z.literal("")),
});

export const StoreTaxSchema = z.object({
  // isNafdacReg
  nafDacReg: z
    .string({ message: "Nafdac Number is required" })
    .min(8, { message: "Enter a valid Nafdac number" }),
  // nafDacDoc
  // isVat
});

export const StorePaymentSchema = z.object({
  payoutMethod: z.string().min(1, { message: "Payout method is required" }),
  bankName: z.string().min(1, { message: "Bank Name is required" }),
  bankAcct: z.string().min(1, { message: "Bank Account is required" }),
  bankAcctName: z.string().min(1, { message: "Bank Account Name is required" }),
  payoutFrequency: z
    .string()
    .min(1, { message: "Payout Frequency is required" }),
});

export const StoreShippingSchema = z.object({
  // shipLocation,handleOrders,warehouseRoute
  processTime: z.string().min(1, { message: "Process Time is required" }),
  returns: z.string().min(1, { message: "Method for returns  is required" }),
});

export type PersonalDetSchema = z.infer<typeof PersonalDetSchema>;
export type AddressInfoSchema = z.infer<typeof AddressInfoSchema>;
export type IdVerificationSchema = z.infer<typeof IdVerificationSchema>;
export type BusinessDetailSchema = z.infer<typeof BusinessDetailSchema>;
export type BusinessContactInfoSchema = z.infer<
  typeof BusinessContactInfoSchema
>;
export type BusinessAddressSchema = z.infer<typeof BusinessAddressSchema>;
export type BusinessRegistrationSchema = z.infer<
  typeof BusinessRegistrationSchema
>;
export type StoreInfoSchema = z.infer<typeof StoreInfoSchema>;
export type StoreContactInfoSchema = z.infer<typeof StoreContactInfoSchema>;
export type StoreTaxSchema = z.infer<typeof StoreTaxSchema>;
export type StorePaymentSchema = z.infer<typeof StorePaymentSchema>;
export type StoreShippingSchema = z.infer<typeof StoreShippingSchema>;
