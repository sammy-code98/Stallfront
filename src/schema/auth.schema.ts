import { z } from "zod";

export const LoginSchema = z.object({
  email: z
    .string({ message: "Email is required" })
    .email({ message: "Incorrect email format" }),
  password: z.string({ message: "Password is required" }),
});

export const TwoFAOtpSchema = z.object({
  otp: z
    .string({ message: "OTP is required" })
    .min(4, { message: "OTP must be 4 characters." }),
});

export const CreateAccountSchema = z.object({
  firstName: z
    .string({ message: "First Name is required" })
    .min(2, { message: "First Name is required" }),
  lastName: z
    .string({ message: "Last Name is required" })
    .min(2, { message: "Last Name is required" }),
  email: z
    .string({ message: "Email is required" })
    .email({ message: "Incorrect email format" }),
  phone: z
    .string({ message: "Phone Number is required" })
    .min(8, { message: "Enter a valid phone number" }),
  password: z
    .string({ message: "Password is required" })
    .min(8, { message: "Password must not be less than 8 characters" }),
});

export const CreateAccountOtpSchema = z.object({
  otp: z
    .string({ message: "OTP is required" })
    .min(4, { message: "OTP must be 4 characters." }),
});

export const WaitlistSchema = z.object({
  email: z
    .string({ message: "Email is required" })
    .email({ message: "Incorrect email format" }),
});

export const ForgotPasswordSchema = z.object({
  email: z
    .string({ message: "Email is required" })
    .email({ message: "Incorrect email format" }),
});

export const ForgotPasswordOtpSchema = z.object({
  otp: z
    .string({ message: "OTP is required" })
    .min(4, { message: "OTP must be 4 characters." }),
});

export const SetNewPasswordSchema = z
  .object({
    newPassword: z
      .string({ message: "New Password is required" })
      .min(8, { message: "Password must not be less than 8 characters" }),
    confirmPassword: z.string({ message: "Confirm Password is required" }),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "Passwords must match",
    path: ["confirmPassword"],
  });

export type LoginSchema = z.infer<typeof LoginSchema>;
export type TwoFAOtpSchema = z.infer<typeof TwoFAOtpSchema>;
export type CreateAccountSchema = z.infer<typeof CreateAccountSchema>;
export type CreateAccountOtpSchema = z.infer<typeof CreateAccountOtpSchema>;
export type WaitlistSchema = z.infer<typeof WaitlistSchema>;
export type ForgotPasswordSchema = z.infer<typeof ForgotPasswordSchema>;
export type ForgotPasswordOtpSchema = z.infer<typeof ForgotPasswordOtpSchema>;
export type SetNewPasswordSchema = z.infer<typeof SetNewPasswordSchema>;
