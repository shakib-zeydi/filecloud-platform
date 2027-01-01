import type { Metadata } from "next"
import Link from "next/link"
import { Cloud, FileCheck2, FolderOpen, ShieldCheck } from "lucide-react"

import { LoginForm } from "@/components/auth/login-form"

export const metadata: Metadata = {
  title: "فایل‌کلاد | ورود به حساب کاربری",
  description:
    "به حساب فایل‌کلاد خود وارد شوید و به فایل‌هایتان دسترسی داشته باشید.",
}

export default function LoginPage() {
  return (
    <main className="min-h-screen bg-background p-4 sm:p-6 lg:p-8">
      <div className="mx-auto grid min-h-[calc(100vh-2rem)] max-w-7xl overflow-hidden rounded-3xl border bg-card shadow-sm sm:min-h-[calc(100vh-3rem)] lg:min-h-[calc(100vh-4rem)] lg:grid-cols-2">
        <section className="flex flex-col px-6 py-8 sm:px-12 lg:px-16 lg:py-12">
          <Link
            href="/"
            className="flex w-fit items-center gap-3 font-bold"
            aria-label="فایل‌کلاد، صفحه اصلی"
          >
            <span className="flex size-10 items-center justify-center rounded-xl bg-primary text-primary-foreground">
              <Cloud className="size-5" />
            </span>
            <span>
              فایل‌کلاد{" "}
              <span
                className="block text-xs font-normal text-muted-foreground"
                dir="ltr"
              >
                FILECLOUD
              </span>
            </span>
          </Link>
          <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center py-12">
            <div className="mb-8 flex flex-col gap-3">
              <p className="text-sm font-medium text-muted-foreground">
                فضای شخصی شما منتظرتان است
              </p>
              <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                خوش آمدید
              </h1>
              <p className="text-sm leading-7 text-muted-foreground">
                به حساب خود وارد شوید و فایل‌هایتان را همیشه در دسترس داشته
                باشید.
              </p>
            </div>
            <LoginForm />
          </div>
          <p className="text-center text-xs leading-6 text-muted-foreground">
            فایل‌های شما، همیشه همراه شما.
          </p>
        </section>
        <aside
          className="relative hidden overflow-hidden bg-secondary p-12 lg:flex lg:flex-col lg:justify-between"
          aria-label="معرفی فایل‌کلاد"
        >
          <div className="absolute -inset-e-24 -top-24 size-80 rounded-full bg-primary/5" />
          <div className="absolute -inset-s-20 -bottom-28 size-96 rounded-full bg-primary/5" />
          <div className="relative flex items-center gap-2 text-sm font-medium text-muted-foreground">
            <span className="size-2 rounded-full bg-primary" /> فضای شخصی شما در
            ابر
          </div>
          <div className="relative mx-auto flex w-full max-w-md flex-col gap-9">
            <div className="flex flex-col gap-3 rounded-3xl border bg-card p-6 shadow-lg">
              <div className="mb-4 flex items-center gap-3">
                <span className="flex size-11 items-center justify-center rounded-xl bg-secondary">
                  <FolderOpen className="size-5" />
                </span>
                <div>
                  <p className="text-sm font-semibold">فضای فایل‌های من</p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    همه چیز در یک جا
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-xl border p-3">
                <span className="flex size-10 items-center justify-center rounded-lg bg-secondary">
                  <FileCheck2 className="size-5" />
                </span>
                <div>
                  <p className="text-sm font-medium">فایل‌های شخصی</p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    مرتب و در دسترس
                  </p>
                </div>
                <ShieldCheck className="ms-auto size-4 text-muted-foreground" />
              </div>
            </div>
            <div className="flex flex-col gap-3">
              <h2 className="text-3xl leading-relaxed font-bold">
                فایل‌هایتان، هر جا که هستید.
              </h2>
              <p className="max-w-sm text-sm leading-7 text-muted-foreground">
                به فضای شخصی خود برگردید و همه چیز را در یک جا داشته باشید.
              </p>
            </div>
          </div>
          <p className="relative text-xs text-muted-foreground">
            فضای بیشتر برای چیزهایی که اهمیت دارند.
          </p>
        </aside>
      </div>
    </main>
  )
}
