import axios from "axios"
import type { FieldPath, FieldValues, UseFormSetError } from "react-hook-form"
import { toast } from "sonner"

type ValidationResponse = {
  message?: string
  errors?: Record<string, string[]>
}

export function handleApiValidationErrors<TFieldValues extends FieldValues>(
  error: unknown,
  setError: UseFormSetError<TFieldValues>,
  fields: readonly FieldPath<TFieldValues>[],
  fallbackMessage = "خطایی رخ داد. لطفاً دوباره تلاش کنید."
): void {
  if (
    !axios.isAxiosError<ValidationResponse>(error) ||
    error.response?.status !== 422
  ) {
    toast.error(fallbackMessage)
    return
  }

  const response = error.response.data
  const validationErrors = response?.errors
  let hasFieldError = false
  let hasUnknownError = false

  if (validationErrors && typeof validationErrors === "object") {
    for (const [name, messages] of Object.entries(validationErrors)) {
      const message = Array.isArray(messages) ? messages[0] : undefined
      if (typeof message !== "string" || !message) continue

      const field = fields.find((fieldName) => fieldName === name)
      if (field) {
        setError(field, { type: "server", message })
        hasFieldError = true
      } else {
        hasUnknownError = true
      }
    }
  }

  if (!hasFieldError || hasUnknownError) {
    const message =
      typeof response?.message === "string" && response.message
        ? response.message
        : "اطلاعات واردشده را بررسی کنید."

    toast.error(message)
  }
}
