"use client"

import { useState } from "react"
import Link from "next/link"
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
import { loginSchema, type LoginSchema } from "@/schemas/auth"
import { authMutations, authQueries } from "@/services/auth/queries"

export function LoginForm() {
  const router = useRouter()
  const queryClient = useQueryClient()
  const [showPassword, setShowPassword] = useState(false)
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<LoginSchema>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  })

  const mutation = useMutation({
    ...authMutations.loginUser(),
    onSuccess: () => {
      queryClient.removeQueries({
        queryKey: authQueries.currentUser().queryKey,
      })
      toast.success("با موفقیت وارد حساب خود شدید.")
      router.push("/dashboard")
      router.refresh()
    },
    onError: (error) => {
      handleApiValidationErrors(
        error,
        setError,
        ["email", "password"],
        "ورود انجام نشد. اتصال خود را بررسی کنید و دوباره تلاش کنید."
      )
    },
  })

  return (
    <form
      noValidate
      onSubmit={handleSubmit((values) => mutation.mutate(values))}
    >
      <FieldGroup>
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
              autoComplete="current-password"
              className="h-full text-left"
              aria-invalid={!!errors.password}
              aria-describedby={errors.password ? "password-error" : undefined}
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
        <Link
          href="/forgot-password"
          className="w-fit text-sm font-medium text-primary underline-offset-4 hover:underline"
        >
          رمز عبور را فراموش کرده‌اید؟
        </Link>
        <Button
          type="submit"
          size="lg"
          className="h-11 w-full"
          disabled={mutation.isPending}
        >
          {mutation.isPending ? (
            <>
              <LoaderCircle data-icon="inline-start" className="animate-spin" />{" "}
              در حال ورود...
            </>
          ) : (
            <>
              ورود به حساب کاربری <ArrowLeft data-icon="inline-end" />
            </>
          )}
        </Button>
        <p className="text-center text-sm text-muted-foreground">
          حساب کاربری ندارید؟{" "}
          <Link
            href="/register"
            className="font-medium text-primary underline-offset-4 hover:underline"
          >
            ثبت‌نام کنید
          </Link>
        </p>
      </FieldGroup>
    </form>
  )
}
