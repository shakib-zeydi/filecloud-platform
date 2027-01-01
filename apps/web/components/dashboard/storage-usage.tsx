import { formatBytes } from "@/lib/format-bytes"
import type { CurrentUser } from "@/services/auth/types"

export function StorageUsage({
  user,
  isPending,
}: {
  user?: CurrentUser
  isPending: boolean
}) {
  const used = Number(user?.quota_bytes_used ?? 0)
  const quota = Number(user?.quota_bytes ?? 0)
  const percentage =
    quota > 0 ? Math.min(100, Math.max(0, (used / quota) * 100)) : 0

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-2 text-sm">
        <span className="font-medium">فضای ذخیره‌سازی</span>
        {user && (
          <span className="text-xs text-muted-foreground">
            {new Intl.NumberFormat("fa-IR", {
              maximumFractionDigits: 1,
            }).format(percentage)}
            ٪
          </span>
        )}
      </div>
      {user ? (
        <>
          <div
            role="progressbar"
            aria-label="فضای استفاده‌شده"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(percentage)}
            className="h-2 overflow-hidden rounded-full bg-secondary"
          >
            <div
              className="h-full rounded-full bg-primary"
              style={{ width: `${percentage}%` }}
            />
          </div>
          <p className="text-xs text-muted-foreground">
            {formatBytes(used)} از {formatBytes(quota)} مصرف شده
          </p>
        </>
      ) : (
        <p className="text-xs text-muted-foreground">
          {isPending
            ? "در حال دریافت اطلاعات فضا..."
            : "اطلاعات فضا در دسترس نیست."}
        </p>
      )}
    </div>
  )
}
