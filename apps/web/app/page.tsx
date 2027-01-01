import { Metadata } from "next"

export const metadata: Metadata = {
  title: "فایل‌کلاد | پلتفرم ابری مدیریت فایل",
  description: "هرجا و در هر زمان به فایل هایتان دسترسی داشته باشید.",
}

export default async function HomePage() {
  return (
    <div>
      <h1>خانه</h1>
    </div>
  )
}
