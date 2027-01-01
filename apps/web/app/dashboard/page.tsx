import type { Metadata } from "next"

import { Dashboard } from "@/components/dashboard/dashboard"

export const metadata: Metadata = {
  title: "داشبورد | فایل‌کلاد",
  description: "فضای شخصی شما در فایل‌کلاد",
}

export default function DashboardPage() {
  return <Dashboard />
}
