"use client"

import Link from "next/link"
import {
  Cloud,
  Clock3,
  FolderOpen,
  HardDrive,
  Image,
  LayoutDashboard,
  Settings,
  Star,
  Trash2,
  UserRound,
  UsersRound,
} from "lucide-react"

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar"
import { StorageUsage } from "@/components/dashboard/storage-usage"
import type { CurrentUser } from "@/services/auth/types"

const navigation = [
  {
    title: "فضای کاری",
    items: [
      { title: "نمای کلی", href: "#overview", icon: LayoutDashboard },
      { title: "فایل‌های من", href: "#files", icon: FolderOpen },
      { title: "فضای ذخیره‌سازی", href: "#storage", icon: HardDrive },
    ],
  },
  {
    title: "دسترسی سریع",
    items: [
      { title: "فایل‌های اخیر", icon: Clock3 },
      { title: "ستاره‌دارها", icon: Star },
      { title: "تصاویر", icon: Image },
      { title: "اشتراک‌گذاری‌شده", icon: UsersRound },
      { title: "سطل زباله", icon: Trash2 },
    ],
  },
  {
    title: "حساب کاربری",
    items: [
      { title: "حساب من", href: "#account", icon: UserRound },
      { title: "تنظیمات", icon: Settings },
    ],
  },
]

export function DashboardSidebar({
  user,
  isPending,
}: {
  user?: CurrentUser
  isPending: boolean
}) {
  const { isMobile, setOpenMobile } = useSidebar()

  return (
    <Sidebar side="right" dir="rtl" collapsible="icon">
      <SidebarHeader className="px-4 py-6 group-data-[collapsible=icon]:items-center group-data-[collapsible=icon]:px-2">
        <Link
          href="/dashboard"
          className="flex items-center gap-3 font-bold"
          aria-label="داشبورد فایل‌کلاد"
        >
          <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Cloud className="size-5" />
          </span>
          <span className="group-data-[collapsible=icon]:hidden">
            فایل‌کلاد{" "}
            <span
              className="block text-xs font-normal tracking-wider text-muted-foreground"
              dir="ltr"
            >
              FILECLOUD
            </span>
          </span>
        </Link>
      </SidebarHeader>
      <SidebarContent
        role="navigation"
        aria-label="ناوبری داشبورد"
        className="gap-3 group-data-[collapsible=icon]:overflow-y-auto"
      >
        {navigation.map((group) => (
          <SidebarGroup key={group.title}>
            <SidebarGroupLabel>{group.title}</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu className="gap-2">
                {group.items.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    {"href" in item ? (
                      <SidebarMenuButton
                        render={<a href={item.href} />}
                        size="lg"
                        className="group-data-[collapsible=icon]:justify-center"
                        aria-label={item.title}
                        isActive={item.href === "#overview"}
                        tooltip={{ children: item.title, side: "left" }}
                        onClick={() => {
                          if (isMobile) setOpenMobile(false)
                        }}
                      >
                        <item.icon />
                        <span className="group-data-[collapsible=icon]:hidden">
                          {item.title}
                        </span>
                      </SidebarMenuButton>
                    ) : (
                      <SidebarMenuButton
                        size="lg"
                        className="group-data-[collapsible=icon]:justify-center aria-disabled:pointer-events-auto"
                        aria-disabled="true"
                        aria-label={`${item.title}، به‌زودی`}
                        tooltip={{
                          children: `${item.title}، به‌زودی`,
                          side: "left",
                        }}
                      >
                        <item.icon />
                        <span className="group-data-[collapsible=icon]:hidden">
                          {item.title}
                        </span>
                        <span className="ms-auto text-xs group-data-[collapsible=icon]:hidden">
                          به‌زودی
                        </span>
                      </SidebarMenuButton>
                    )}
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>
      <SidebarFooter className="p-4 group-data-[collapsible=icon]:hidden">
        <div className="rounded-2xl border bg-card p-4">
          <StorageUsage user={user} isPending={isPending} />
        </div>
      </SidebarFooter>
    </Sidebar>
  )
}
