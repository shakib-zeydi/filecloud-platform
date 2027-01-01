"use client"

import { useQuery } from "@tanstack/react-query"
import {
  CloudUpload,
  Files,
  HardDrive,
  ShieldCheck,
  Sparkles,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import { TooltipProvider } from "@/components/ui/tooltip"
import { DashboardSidebar } from "@/components/dashboard/dashboard-sidebar"
import { AccountMenu } from "@/components/dashboard/account-menu"
import { formatBytes } from "@/lib/format-bytes"
import { authQueries } from "@/services/auth/queries"

export function Dashboard() {
  const {
    data: user,
    isPending,
    isError,
    refetch,
  } = useQuery(authQueries.currentUser())
  const used = Number(user?.quota_bytes_used ?? 0)
  const quota = Number(user?.quota_bytes ?? 0)
  const percentage =
    quota > 0 ? Math.min(100, Math.max(0, (used / quota) * 100)) : 0

  return (
    <TooltipProvider>
      <SidebarProvider>
        <DashboardSidebar user={user} isPending={isPending} />
        <SidebarInset id="overview" className="min-w-0">
          <header className="flex min-h-20 items-center justify-between gap-4 border-b bg-card px-5 py-4 sm:px-8 lg:px-12">
            <div className="flex items-center gap-3">
              <SidebarTrigger aria-label="باز و بسته کردن منوی کناری" />
              <div>
                <p className="text-sm font-semibold">نمای کلی</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  فضای شخصی شما در فایل‌کلاد
                </p>
              </div>
            </div>
            <AccountMenu user={user} isPending={isPending} />
          </header>

          <div className="mx-auto flex w-full max-w-[100rem] flex-col gap-8 px-5 py-8 sm:px-8 lg:gap-10 lg:px-12 lg:py-12 2xl:px-16">
            <section className="relative overflow-hidden rounded-3xl bg-primary px-6 py-8 text-primary-foreground sm:px-9 sm:py-10 lg:px-12 lg:py-14">
              <div className="absolute -end-12 -top-20 size-56 rounded-full bg-primary-foreground/10" />
              <div className="absolute end-32 -bottom-28 size-56 rounded-full bg-primary-foreground/5" />
              <div className="relative flex max-w-3xl flex-col gap-4 lg:gap-5">
                <span className="flex w-fit items-center gap-2 rounded-full border border-primary-foreground/20 px-3 py-1 text-xs">
                  <Sparkles className="size-3.5" /> فضای شخصی شما
                </span>
                <h1 className="text-2xl leading-relaxed font-bold sm:text-3xl lg:text-4xl">
                  {user?.name
                    ? `${user.name}، خوش آمدید`
                    : "به فایل‌کلاد خوش آمدید"}
                </h1>
                <p className="max-w-2xl text-sm leading-7 text-primary-foreground/85 lg:text-base lg:leading-8">
                  یک خانه برای فایل‌های شما؛ جایی برای مرتب نگه داشتن و دسترسی
                  به آن‌ها، هر کجا که باشید.
                </p>
              </div>
            </section>

            {isError && (
              <div
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl border bg-card p-4 text-sm"
                role="status"
              >
                <p>
                  دریافت اطلاعات حساب ممکن نشد. اتصال و وضعیت ورود خود را بررسی
                  کنید.
                </p>
                <Button variant="outline" onClick={() => refetch()}>
                  تلاش دوباره
                </Button>
              </div>
            )}

            <div className="grid gap-5 lg:grid-cols-[minmax(0,2fr)_minmax(320px,1fr)] lg:gap-8">
              <section
                id="files"
                className="rounded-2xl border bg-card p-6 shadow-sm sm:p-8 lg:p-10"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h2 className="text-base font-bold lg:text-lg">
                      فایل‌های من
                    </h2>
                    <p className="mt-2 text-sm text-muted-foreground lg:text-base">
                      فضایی برای فایل‌ها و پوشه‌های شما
                    </p>
                  </div>
                  <span className="flex size-10 items-center justify-center rounded-xl bg-secondary text-secondary-foreground">
                    <Files className="size-5" />
                  </span>
                </div>
                <div className="flex min-h-64 flex-col items-center justify-center gap-4 text-center lg:min-h-96">
                  <span className="flex size-16 items-center justify-center rounded-2xl bg-secondary text-primary">
                    <CloudUpload className="size-7" />
                  </span>
                  <div className="flex flex-col gap-2">
                    <h3 className="font-semibold">
                      فایل‌هایتان اینجا قرار می‌گیرند
                    </h3>
                    <p className="max-w-xs text-sm leading-7 text-muted-foreground">
                      امکان بارگذاری و مدیریت فایل‌ها در مراحل بعدی آماده
                      می‌شود.
                    </p>
                  </div>
                </div>
              </section>
              <div className="flex flex-col gap-5">
                <section
                  id="storage"
                  className="rounded-2xl border bg-card p-6 shadow-sm lg:p-8"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex size-10 items-center justify-center rounded-xl bg-secondary text-secondary-foreground">
                      <HardDrive className="size-5" />
                    </span>
                    <div>
                      <h2 className="text-sm font-bold">فضای ذخیره‌سازی</h2>
                      <p className="mt-1 text-xs text-muted-foreground">
                        میزان استفاده از فضای شما
                      </p>
                    </div>
                  </div>
                  {user ? (
                    <>
                      <p className="mt-7 text-lg font-bold">
                        {formatBytes(used)}{" "}
                        <span className="text-sm font-normal text-muted-foreground">
                          از {formatBytes(quota)}
                        </span>
                      </p>
                      <div
                        role="progressbar"
                        aria-label="فضای استفاده‌شده"
                        aria-valuemin={0}
                        aria-valuemax={100}
                        aria-valuenow={Math.round(percentage)}
                        className="mt-4 h-2 overflow-hidden rounded-full bg-secondary"
                      >
                        <div
                          className="h-full rounded-full bg-primary"
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                      <p className="mt-3 text-xs text-muted-foreground">
                        {new Intl.NumberFormat("fa-IR", {
                          maximumFractionDigits: 1,
                        }).format(percentage)}
                        ٪ استفاده شده
                      </p>
                    </>
                  ) : (
                    <p className="mt-6 text-sm leading-7 text-muted-foreground">
                      {isPending
                        ? "در حال دریافت اطلاعات فضا..."
                        : "اطلاعات فضا در دسترس نیست."}
                    </p>
                  )}
                </section>
                <section className="rounded-2xl border bg-secondary/50 p-6 lg:flex-1 lg:p-8">
                  <ShieldCheck className="size-5 text-primary" />
                  <h2 className="mt-4 text-sm font-bold">همه چیز در یک جا</h2>
                  <p className="mt-2 text-sm leading-7 text-muted-foreground">
                    فایل‌کلاد همراه شماست تا فضای شخصی‌تان را ساده‌تر مدیریت
                    کنید.
                  </p>
                </section>
              </div>
            </div>
          </div>
        </SidebarInset>
      </SidebarProvider>
    </TooltipProvider>
  )
}
