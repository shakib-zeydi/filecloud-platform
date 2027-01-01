"use client"

import { useRouter } from "next/navigation"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import axios from "axios"
import { ChevronDown, LogOut, UserRound } from "lucide-react"
import { toast } from "sonner"

import { StorageUsage } from "@/components/dashboard/storage-usage"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { authMutations } from "@/services/auth/queries"
import type { CurrentUser } from "@/services/auth/types"

export function AccountMenu({
  user,
  isPending,
}: {
  user?: CurrentUser
  isPending: boolean
}) {
  const router = useRouter()
  const queryClient = useQueryClient()

  const completeLogout = async () => {
    await queryClient.cancelQueries()
    queryClient.removeQueries()
    toast.success("با موفقیت از حساب خود خارج شدید.")
    router.replace("/login")
    router.refresh()
  }

  const mutation = useMutation({
    ...authMutations.logoutUser(),
    onSuccess: completeLogout,
    onError: (error) => {
      if (axios.isAxiosError(error) && error.response?.status === 401) {
        void completeLogout()
        return
      }

      toast.error("خروج از حساب انجام نشد. دوباره تلاش کنید.")
    },
  })

  const name = user?.name ?? (isPending ? "در حال بارگذاری..." : "حساب کاربری")

  return (
    <div id="account">
      <DropdownMenu>
        <DropdownMenuTrigger
          render={<Button variant="ghost" className="h-auto gap-3 p-2" />}
          aria-label="منوی حساب کاربری"
        >
          <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-secondary text-secondary-foreground">
            <UserRound className="size-5" />
          </span>
          <span className="max-w-24 truncate text-sm font-medium sm:max-w-48">
            {name}
          </span>
          <ChevronDown className="text-muted-foreground" />
        </DropdownMenuTrigger>
        <DropdownMenuContent
          align="end"
          className="w-72 max-w-[calc(100vw-2rem)]"
          dir="rtl"
        >
          <DropdownMenuGroup>
            <DropdownMenuLabel className="px-2 py-2">
              <span className="block text-sm font-medium text-foreground">
                {name}
              </span>
              {user?.email && (
                <span className="mt-1 block text-xs font-normal" dir="ltr">
                  {user.email}
                </span>
              )}
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <div className="px-2 py-3">
              <StorageUsage user={user} isPending={isPending} />
            </div>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="gap-2 px-2 py-2" disabled>
              <UserRound />
              حساب کاربری
              <span className="ms-auto text-xs">به‌زودی</span>
            </DropdownMenuItem>
            <DropdownMenuItem
              variant="destructive"
              className="gap-2 px-2 py-2"
              disabled={mutation.isPending}
              onClick={() => mutation.mutate()}
            >
              <LogOut />
              {mutation.isPending ? "در حال خروج..." : "خروج از حساب"}
            </DropdownMenuItem>
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  )
}
