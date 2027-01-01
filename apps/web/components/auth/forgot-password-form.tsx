"use client"

import Link from "next/link"
import { zodResolver } from "@hookform/resolvers/zod"
import { useMutation } from "@tanstack/react-query"
import { ArrowRight, LoaderCircle, Send } from "lucide-react"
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
import { forgotPasswordSchema, type ForgotPasswordSchema } from "@/schemas/auth"
import { authMutations } from "@/services/auth/queries"

export function ForgotPasswordForm() {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<ForgotPasswordSchema>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: { email: "" },
  })
  const mutation = useMutation({
    ...authMutations.forgotPassword(),
    onSuccess: () =>
      toast.success("لینک بازیابی رمز عبور به ایمیل شما ارسال شد."),
    onError: (error) =>
      handleApiValidationErrors(
        error,
        setError,
        ["email"],
        "ارسال لینک انجام نشد. دوباره تلاش کنید."
      ),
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
        <Button
          type="submit"
          size="lg"
          className="h-11 w-full"
          disabled={mutation.isPending}
        >
          {mutation.isPending ? (
            <LoaderCircle data-icon="inline-start" className="animate-spin" />
          ) : (
            <Send data-icon="inline-start" />
          )}
          {mutation.isPending ? "در حال ارسال..." : "ارسال لینک بازیابی"}
        </Button>
        <Link
          href="/login"
          className="flex items-center justify-center gap-2 text-sm font-medium text-primary underline-offset-4 hover:underline"
        >
          <ArrowRight className="size-4" /> بازگشت به ورود
        </Link>
      </FieldGroup>
    </form>
  )
}
