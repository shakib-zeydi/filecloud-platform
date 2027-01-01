import type { Metadata } from "next"

import { VerifyEmailCard } from "@/components/auth/verify-email-card"

export const metadata: Metadata = {
  title: "فایل‌کلاد | تأیید ایمیل",
  description: "برای ورود به فضای شخصی خود، ایمیلتان را تأیید کنید.",
}

export default function VerifyEmailPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background p-4">
      <VerifyEmailCard />
    </main>
  )
}
