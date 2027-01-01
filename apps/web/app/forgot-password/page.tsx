import type { Metadata } from "next"

import { ForgotPasswordForm } from "@/components/auth/forgot-password-form"
import { RecoveryCard } from "@/components/auth/recovery-card"

export const metadata: Metadata = { title: "فایل‌کلاد | فراموشی رمز عبور" }

export default function ForgotPasswordPage() {
  return (
    <RecoveryCard
      title="رمز عبورتان را فراموش کرده‌اید؟"
      description="ایمیل حساب خود را وارد کنید تا لینک بازیابی رمز عبور برایتان ارسال شود."
    >
      <ForgotPasswordForm />
    </RecoveryCard>
  )
}
