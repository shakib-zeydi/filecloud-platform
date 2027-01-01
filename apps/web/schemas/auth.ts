import * as z from "zod"

export const registerSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(1, "نام خود را وارد کنید.")
      .max(255, "نام نمی‌تواند بیشتر از ۲۵۵ نویسه باشد."),

    email: z
      .email("ایمیل معتبر وارد کنید.")
      .max(255, "ایمیل نمی‌تواند بیشتر از ۲۵۵ نویسه باشد."),

    password: z.string().min(8, "رمز عبور باید حداقل ۸ نویسه باشد."),

    password_confirmation: z.string().min(1, "تکرار رمز عبور را وارد کنید."),
  })
  .refine((values) => values.password === values.password_confirmation, {
    path: ["password_confirmation"],
    message: "تکرار رمز عبور با رمز عبور مطابقت ندارد.",
  })

export type RegisterSchema = z.infer<typeof registerSchema>

export const loginSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, "ایمیل خود را وارد کنید.")
    .pipe(z.email("ایمیل معتبر وارد کنید.")),
  password: z.string().min(1, "رمز عبور خود را وارد کنید."),
})

export type LoginSchema = z.infer<typeof loginSchema>

export const forgotPasswordSchema = z.object({
  email: loginSchema.shape.email,
})

export type ForgotPasswordSchema = z.infer<typeof forgotPasswordSchema>

export const resetPasswordSchema = z
  .object({
    email: loginSchema.shape.email,
    password: z.string().min(8, "رمز عبور باید حداقل ۸ نویسه باشد."),
    password_confirmation: z.string().min(1, "تکرار رمز عبور را وارد کنید."),
  })
  .refine((values) => values.password === values.password_confirmation, {
    path: ["password_confirmation"],
    message: "تکرار رمز عبور با رمز عبور مطابقت ندارد.",
  })

export type ResetPasswordSchema = z.infer<typeof resetPasswordSchema>
