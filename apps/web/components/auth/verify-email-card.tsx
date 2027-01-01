"use client"

import { useRouter } from "next/navigation"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import axios from "axios"
import { Cloud, LoaderCircle, MailCheck, RefreshCw, Send } from "lucide-react"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { authAPI } from "@/services/auth/api"
import { authMutations, authQueries } from "@/services/auth/queries"

export function VerifyEmailCard() {
  const router = useRouter()
  const queryClient = useQueryClient()
  const { data: user } = useQuery(authQueries.currentUser())

  const resend = useMutation({
    ...authMutations.resendVerificationEmail(),
    onSuccess: (response) => {
      toast.success(response.message || "لینک تأیید ایمیل ارسال شد.")
      router.refresh()
    },
    onError: (error) => {
      if (axios.isAxiosError(error) && error.response?.status === 429) {
        toast.error(
          "تعداد درخواست‌ها بیش از حد مجاز است. کمی بعد دوباره تلاش کنید."
        )
        return
      }
      if (axios.isAxiosError(error) && error.response?.status === 401) {
        router.replace("/login")
        router.refresh()
        return
      }
      toast.error("ارسال ایمیل انجام نشد. دوباره تلاش کنید.")
    },
  })

  const checkVerification = useMutation({
    mutationFn: authAPI.getCurrentUser,
    onSuccess: (currentUser) => {
      queryClient.setQueryData(authQueries.currentUser().queryKey, currentUser)
      if (currentUser.email_verified_at) {
        router.replace("/dashboard")
        router.refresh()
        return
      }
      toast.info("ایمیل شما هنوز تأیید نشده است.")
    },
    onError: (error) => {
      if (axios.isAxiosError(error) && error.response?.status === 401) {
        router.replace("/login")
        router.refresh()
        return
      }
      toast.error("بررسی وضعیت ایمیل انجام نشد. دوباره تلاش کنید.")
    },
  })

  return (
    <Card className="w-full max-w-md gap-6 p-6 shadow-sm sm:p-8">
      <CardHeader className="flex flex-col items-center gap-4 px-0 text-center">
        <span className="flex size-14 items-center justify-center rounded-2xl bg-secondary text-primary">
          <MailCheck className="size-7" />
        </span>
        <div className="flex flex-col gap-2">
          <CardTitle className="text-xl font-bold">
            ایمیلتان را تأیید کنید
          </CardTitle>
          <CardDescription className="leading-7">
            برای ورود به فایل‌کلاد، روی لینک تأییدی که به ایمیلتان فرستاده‌ایم
            کلیک کنید.
          </CardDescription>
        </div>
      </CardHeader>
      <CardContent className="flex flex-col gap-4 px-0 text-center">
        {user?.email && (
          <p dir="ltr" className="text-sm font-medium break-all">
            {user.email}
          </p>
        )}
        <Button
          className="w-full"
          size='lg'
          disabled={resend.isPending}
          onClick={() => resend.mutate()}
        >
          {resend.isPending ? (
            <LoaderCircle data-icon="inline-start" className="animate-spin" />
          ) : (
            <Send data-icon="inline-start" />
          )}
          {resend.isPending ? "در حال ارسال..." : "ارسال مجدد ایمیل تأیید"}
        </Button>
        <p className="text-xs leading-6 text-muted-foreground">
          ایمیل را دریافت نکردید؟ پوشه هرزنامه را نیز بررسی کنید.
        </p>
        <p className="flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
          <Cloud className="size-4" /> فایل‌کلاد
        </p>
      </CardContent>
    </Card>
  )
}
