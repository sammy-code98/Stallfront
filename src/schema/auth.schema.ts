import { z } from "zod";

const email = z
  .string()
  .trim()
  .min(1, "Enter your email address")
  .email("Enter a valid email address, like you@example.com");

const newPassword = z
  .string()
  .min(8, "Use at least 8 characters")
  .regex(/[\d\W_]/, "Include at least one number or symbol");

export const LoginSchema = z.object({
  email,
  password: z.string().min(1, "Enter your password"),
});

export const CreateAccountSchema = z.object({
  firstName: z.string().trim().min(2, "Enter your first name"),
  lastName: z.string().trim().min(2, "Enter your last name"),
  email,
  phone: z.string().min(8, "Enter a valid phone number"),
  password: newPassword,
});

export const EmailOnlySchema = z.object({ email });

export const SetNewPasswordSchema = z
  .object({
    newPassword,
    confirmPassword: z.string().min(1, "Enter the password again"),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "The passwords don't match",
    path: ["confirmPassword"],
  });

export type LoginSchema = z.infer<typeof LoginSchema>;
export type CreateAccountSchema = z.infer<typeof CreateAccountSchema>;
export type EmailOnlySchema = z.infer<typeof EmailOnlySchema>;
export type SetNewPasswordSchema = z.infer<typeof SetNewPasswordSchema>;
