import { cn } from "@/lib/utils";
import { getShopOpenInfo } from "@/lib/shop-hours";
import type { WorkingHours } from "@/types/site";

export function ShopOpenBadge({
  hours,
  className,
  compact = false,
}: {
  hours: WorkingHours[];
  className?: string;
  compact?: boolean;
}) {
  const { isOpen } = getShopOpenInfo(hours);

  return (
    <a
      href="#status"
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border backdrop-blur-sm transition hover:border-gold/50",
        isOpen
          ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-400"
          : "border-destructive/40 bg-destructive/10 text-destructive",
        compact ? "px-2 py-1 text-[10px] sm:text-xs" : "px-3 py-1.5 text-xs sm:text-sm",
        className,
      )}
    >
      <span
        className={cn(
          "size-1.5 sm:size-2 rounded-full shrink-0",
          isOpen ? "bg-emerald-500 animate-pulse" : "bg-destructive",
        )}
      />
      <span className="font-semibold whitespace-nowrap">{isOpen ? "مفتوح" : "مغلق"}</span>
    </a>
  );
}
