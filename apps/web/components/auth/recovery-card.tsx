import type { ReactNode } from "react"
import Link from "next/link"
import { Cloud, KeyRound } from "lucide-react"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

export function RecoveryCard({
  title,
  description,
  children,
}: {
  title: string
  description: string
  children: ReactNode
}) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background p-4">
      <Card className="w-full max-w-md gap-6 p-6 shadow-sm sm:p-8">
        <CardHeader className="flex flex-col gap-5 px-0">
          <Link
            href="/"
            className="flex w-fit items-center gap-2 font-bold text-primary"
            aria-label="فایل‌کلاد، صفحه اصلی"
          >
            <Cloud className="size-6" /> فایل‌کلاد
          </Link>
          <span className="flex size-12 items-center justify-center rounded-2xl bg-secondary text-primary">
            <KeyRound className="size-6" />
          </span>
          <div className="flex flex-col gap-2">
            <CardTitle className="text-xl font-bold">{title}</CardTitle>
            <CardDescription className="leading-7">
              {description}
            </CardDescription>
          </div>
        </CardHeader>
        <CardContent className="px-0">{children}</CardContent>
      </Card>
    </main>
  )
}
