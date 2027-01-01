"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { zodResolver } from "@hookform/resolvers/zod"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { ArrowLeft, Eye, EyeOff, LoaderCircle } from "lucide-react"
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
import { registerSchema, RegisterSchema } from "@/schemas/auth"
import { authMutations, authQueries } from "@/services/auth/queries"

export function RegisterForm() {
  const router = useRouter()
  const queryClient = useQueryClient()
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmation, setShowConfirmation] = useState(false)

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<RegisterSchema>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      password_confirmation: "",
    },
  })

  const mutation = useMutation({
    ...authMutations.registerUser(),
    onSuccess: () => {
      queryClient.removeQueries({
        queryKey: authQueries.currentUser().queryKey,
      })
      toast.success(
        "حساب شما ساخته شد. برای تأیید ایمیل، صندوق ورودی خود را بررسی کنید."
      )
      router.push("/dashboard")
      router.refresh()
    },
    onError: (error) => {
      handleApiValidationErrors(
        error,
        setError,
        ["name", "email", "password", "password_confirmation"],
        "ثبت‌نام انجام نشد. اتصال خود را بررسی کنید و دوباره تلاش کنید."
      )
    },
  })

  return (
    <form
      noValidate
      onSubmit={handleSubmit((values) => {
        mutation.mutate(values)
      })}
    >
      <FieldGroup>
        <Field data-invalid={!!errors.name}>
          <FieldLabel htmlFor="name">نام و نام خانوادگی</FieldLabel>
          <Input
            id="name"
            autoComplete="name"
            placeholder="نام خود را وارد کنید"
            className="h-11"
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "name-error" : undefined}
            {...register("name")}
          />
          <FieldError id="name-error" errors={[errors.name]} />
        </Field>
        <Field data-invalid={!!errors.email}>
          <FieldLabel htmlFor="email">ایمیل</FieldLabel>
          <Input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="name@example.com"
            dir="ltr"
            className="h-11 text-left"
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "email-error" : undefined}
            {...register("email")}
          />
          <FieldError id="email-error" errors={[errors.email]} />
        </Field>
        <Field data-invalid={!!errors.password}>
          <FieldLabel htmlFor="password">رمز عبور</FieldLabel>
          <InputGroup dir="ltr" className="h-11">
            <InputGroupInput
              id="password"
              type={showPassword ? "text" : "password"}
              autoComplete="new-password"
              className="h-full text-left"
              aria-invalid={!!errors.password}
              aria-describedby={
                errors.password ? "password-error" : "password-hint"
              }
              {...register("password")}
            />
            <InputGroupAddon align="inline-start">
              <InputGroupButton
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
            تکرار رمز عبور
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
          {mutation.isPending ? (
            <>
              <LoaderCircle data-icon="inline-start" className="animate-spin" />{" "}
              در حال ساخت حساب...
            </>
          ) : (
            <>
              ساخت حساب کاربری <ArrowLeft data-icon="inline-end" />
            </>
          )}
        </Button>
      </FieldGroup>
    </form>
  )
}
