import type { Metadata } from "next"

import { RecoveryCard } from "@/components/auth/recovery-card"
import { ResetPasswordForm } from "@/components/auth/reset-password-form"

export const metadata: Metadata = {
  title: "فایل‌کلاد | تنظیم رمز عبور جدید",
  referrer: "no-referrer",
}

export default async function ResetPasswordPage({
  params,
  searchParams,
}: {
  params: Promise<{ token: string }>
  searchParams: Promise<{ email?: string | string[] }>
}) {
  const { token } = await params
  const { email } = await searchParams
  return (
    <RecoveryCard
      title="رمز عبور جدید"
      description="رمز عبور جدیدی برای حساب فایل‌کلاد خود انتخاب کنید."
    >
      <ResetPasswordForm
        token={token}
        email={typeof email === "string" ? email : ""}
      />
    </RecoveryCard>
  )
}
