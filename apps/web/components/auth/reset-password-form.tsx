"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { zodResolver } from "@hookform/resolvers/zod"
import { useMutation } from "@tanstack/react-query"
import { Eye, EyeOff, LoaderCircle } from "lucide-react"
import { useForm } from "react-hook-form"
import { toast } from "sonner"

import { handleApiValidationErrors } from "@/lib/handle-api-validation-errors"
import { Button } from "@/components/ui/button"
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group"
import { resetPasswordSchema, type ResetPasswordSchema } from "@/schemas/auth"
import { authMutations } from "@/services/auth/queries"

export function ResetPasswordForm({
  token,
  email,
}: {
  token: string
  email: string
}) {
  const router = useRouter()
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmation, setShowConfirmation] = useState(false)
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<ResetPasswordSchema>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: { email, password: "", password_confirmation: "" },
  })

  const mutation = useMutation({
    ...authMutations.resetPassword(),
    onSuccess: () => {
      toast.success("رمز عبور شما با موفقیت تغییر کرد. اکنون وارد شوید.")
      router.replace("/login")
      router.refresh()
    },
    onError: (error) =>
      handleApiValidationErrors(
        error,
        setError,
        ["email", "password", "password_confirmation"],
        "تغییر رمز عبور انجام نشد. دوباره تلاش کنید."
      ),
  })

  return (
    <form
      noValidate
      onSubmit={handleSubmit((values) => mutation.mutate({ ...values, token }))}
    >
      <FieldGroup>
        <Field data-invalid={!!errors.email}>
          <FieldLabel htmlFor="email">ایمیل</FieldLabel>
          <Input
            id="email"
            type="email"
            autoComplete="email"
            dir="ltr"
            className="h-11 text-left"
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "email-error" : undefined}
            {...register("email")}
          />
          <FieldError id="email-error" errors={[errors.email]} />
        </Field>
        <Field data-invalid={!!errors.password}>
          <FieldLabel htmlFor="password">رمز عبور جدید</FieldLabel>
          <InputGroup dir="ltr" className="h-11">
            <InputGroupInput
              id="password"
              type={showPassword ? "text" : "password"}
              autoComplete="new-password"
              className="h-full text-left"
              aria-invalid={!!errors.password}
              aria-describedby={errors.password ? "password-error" : undefined}
              {...register("password")}
            />
            <InputGroupAddon align="inline-start">
              <InputGroupButton
                type="button"
                size="icon-sm"
                aria-label={
                  showPassword ? "مخفی کردن رمز عبور" : "نمایش رمز عبور"
                }
                aria-pressed={showPassword}
                aria-controls="password"
                onClick={() => setShowPassword((visible) => !visible)}
              >
                {showPassword ? <EyeOff /> : <Eye />}
              </InputGroupButton>
            </InputGroupAddon>
          </InputGroup>
          <FieldError id="password-error" errors={[errors.password]} />
        </Field>
        <Field data-invalid={!!errors.password_confirmation}>
          <FieldLabel htmlFor="password_confirmation">
            تکرار رمز عبور جدید
          </FieldLabel>
          <InputGroup dir="ltr" className="h-11">
            <InputGroupInput
              id="password_confirmation"
              type={showConfirmation ? "text" : "password"}
              autoComplete="new-password"
              className="h-full text-left"
              aria-invalid={!!errors.password_confirmation}
              aria-describedby={
                errors.password_confirmation ? "confirmation-error" : undefined
              }
              {...register("password_confirmation")}
            />
            <InputGroupAddon align="inline-start">
              <InputGroupButton
                type="button"
                size="icon-sm"
                aria-label={
                  showConfirmation
                    ? "مخفی کردن تکرار رمز عبور"
                    : "نمایش تکرار رمز عبور"
                }
                aria-pressed={showConfirmation}
                aria-controls="password_confirmation"
                onClick={() => setShowConfirmation((visible) => !visible)}
              >
                {showConfirmation ? <EyeOff /> : <Eye />}
              </InputGroupButton>
            </InputGroupAddon>
          </InputGroup>
          <FieldError
            id="confirmation-error"
            errors={[errors.password_confirmation]}
          />
        </Field>
        <Button
          type="submit"
          size="lg"
          className="h-11 w-full"
          disabled={mutation.isPending}
        >
          {mutation.isPending && (
            <LoaderCircle data-icon="inline-start" className="animate-spin" />
          )}
          {mutation.isPending
            ? "در حال تغییر رمز عبور..."
            : "ذخیره رمز عبور جدید"}
        </Button>
        <Link
          href="/forgot-password"
          className="text-center text-sm font-medium text-primary underline-offset-4 hover:underline"
        >
          درخواست دوباره لینک بازیابی
        </Link>
      </FieldGroup>
    </form>
  )
}
