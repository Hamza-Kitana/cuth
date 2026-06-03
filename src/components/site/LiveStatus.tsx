import { Reveal } from "./Reveal";
import { Users, Clock, CalendarDays, DoorOpen, DoorClosed } from "lucide-react";
import type { ShopStatus, WorkingHours } from "@/types/site";
import {
  dayNames,
  dayNamesShort,
  getShopOpenInfo,
  getWaitLabel,
} from "@/lib/shop-hours";
import { cn } from "@/lib/utils";
import { containerPad, sectionHeaderMb, sectionLead, sectionPad, sectionTitle } from "@/lib/layout";

export function LiveStatus({
  status,
  hours,
}: {
  status: ShopStatus | null;
  hours: WorkingHours[];
}) {
  const busy = status?.is_busy ?? false;
  const customers = status?.current_customers ?? 0;
  const today = new Date().getDay();
  const openInfo = getShopOpenInfo(hours);
  const sortedHours = [...hours].sort((a, b) => a.day_of_week - b.day_of_week);

  return (
    <section id="status" dir="rtl" className={`${sectionPad} bg-gradient-to-b from-card/40 to-background`}>
      <div className={containerPad}>
        <Reveal>
          <div className={`text-center ${sectionHeaderMb}`}>
            <span className="text-gold tracking-[0.3em] text-xs">مباشر الآن</span>
            <h2 className={sectionTitle}>
              حالة المحل <span className="gradient-gold-text">الآن</span>
            </h2>
            <p className={sectionLead}>
              شوف إذا المحل فاتح، كم زبون بالداخل، ومتى أقرب موعد فاضي.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.05}>
          <div className="w-full overflow-hidden rounded-2xl border border-border/80 bg-card/50 shadow-sm">
            {/* مفتوح / مغلق */}
            <div
              className={cn(
                "relative flex flex-col gap-4 p-5 sm:p-8 md:flex-row md:items-center md:justify-between",
                openInfo.isOpen
                  ? "bg-gradient-to-l from-emerald-500/15 via-card to-card"
                  : "bg-gradient-to-l from-destructive/10 via-card to-card",
              )}
            >
              <div className="flex items-start gap-4">
                <div
                  className={cn(
                    "flex size-12 sm:size-14 shrink-0 items-center justify-center rounded-2xl border",
                    openInfo.isOpen ? "border-emerald-500/40 bg-emerald-500/15" : "border-destructive/40 bg-destructive/10",
                  )}
                >
                  {openInfo.isOpen ? (
                    <DoorOpen className="size-6 sm:size-7 text-emerald-500" />
                  ) : (
                    <DoorClosed className="size-6 sm:size-7 text-destructive" />
                  )}
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={cn(
                        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-bold",
                        openInfo.isOpen ? "bg-emerald-500/20 text-emerald-400" : "bg-destructive/20 text-destructive",
                      )}
                    >
                      <span
                        className={cn(
                          "size-2 rounded-full",
                          openInfo.isOpen ? "bg-emerald-500 animate-pulse" : "bg-destructive",
                        )}
                      />
                      {openInfo.isOpen ? "مفتوح الآن" : "مغلق الآن"}
                    </span>
                    {openInfo.isOpen && (
                      <span
                        className={cn(
                          "rounded-full px-2.5 py-0.5 text-xs font-medium",
                          busy ? "bg-destructive/15 text-destructive" : "bg-gold/15 text-gold",
                        )}
                      >
                        {busy ? "مشغول — في زبائن" : "متوفر للاستقبال"}
                      </span>
                    )}
                  </div>
                  <p className="mt-2 text-lg sm:text-2xl font-bold">{openInfo.todayLabel}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{openInfo.hoursLabel}</p>
                  {openInfo.isOpen && openInfo.closesInMinutes != null && openInfo.closesInMinutes <= 120 && (
                    <p className="mt-1 text-xs text-gold/90">
                      يغلق خلال ~{openInfo.closesInMinutes} دقيقة
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* زبائن + وقت فاضي */}
            <div className="grid grid-cols-1 sm:grid-cols-2 border-t border-border/80">
              <div className="flex items-center gap-4 p-5 sm:p-6 border-b sm:border-b-0 sm:border-l border-border/80">
                <div className="flex size-11 items-center justify-center rounded-xl bg-gold/10 border border-gold/30">
                  <Users className="size-6 text-gold" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">الزبائن داخل المحل</p>
                  <p className="text-3xl sm:text-4xl font-black gradient-gold-text leading-none mt-0.5">{customers}</p>
                </div>
              </div>
              <div className="flex items-center gap-4 p-5 sm:p-6">
                <div className="flex size-11 items-center justify-center rounded-xl bg-card border border-border">
                  <Clock className="size-6 text-gold" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">أقرب وقت فاضي</p>
                  <p className="text-xl sm:text-2xl font-bold mt-0.5">
                    {openInfo.isOpen ? getWaitLabel(status, busy) : "عند فتح المحل"}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="mt-8 sm:mt-10 w-full">
            <div className="flex items-center gap-2 mb-5">
              <CalendarDays className="size-5 text-gold" />
              <h3 className="text-lg sm:text-xl font-bold">جدول الدوام الأسبوعي</h3>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2 sm:gap-3">
              {sortedHours.map((h) => {
                const isToday = h.day_of_week === today;
                const isOpenNow = isToday && openInfo.isOpen && h.is_open;

                return (
                  <div
                    key={h.day_of_week}
                    className={cn(
                      "relative flex flex-col items-center rounded-xl border p-3 sm:p-4 text-center transition",
                      isToday
                        ? "border-gold/60 bg-gold/10 shadow-[0_0_24px_-8px] shadow-gold/30"
                        : "border-border/80 bg-card/40 hover:border-border",
                      !h.is_open && "opacity-55",
                    )}
                  >
                    {isToday && (
                      <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 rounded-full bg-gold px-2 py-0.5 text-[10px] font-bold text-primary-foreground whitespace-nowrap">
                        اليوم
                      </span>
                    )}
                    <span className="text-xs sm:text-sm font-bold text-foreground">{dayNamesShort[h.day_of_week]}</span>
                    <span className="hidden sm:block mt-0.5 text-[10px] text-muted-foreground">{dayNames[h.day_of_week]}</span>
                    <div className="mt-2 sm:mt-3 w-full border-t border-border/50 pt-2 sm:pt-3">
                      {h.is_open ? (
                        <>
                          <p className="text-[11px] sm:text-xs font-semibold text-foreground/90 leading-tight">
                            {h.open_time.slice(0, 5)}
                          </p>
                          <p className="text-[10px] text-muted-foreground my-0.5">إلى</p>
                          <p className="text-[11px] sm:text-xs font-semibold text-foreground/90 leading-tight">
                            {h.close_time.slice(0, 5)}
                          </p>
                        </>
                      ) : (
                        <p className="text-xs font-medium text-destructive/90">مغلق</p>
                      )}
                    </div>
                    {isOpenNow && (
                      <span className="mt-2 inline-flex items-center gap-1 text-[10px] text-emerald-500 font-medium">
                        <span className="size-1.5 rounded-full bg-emerald-500 animate-pulse" />
                        مفتوح
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
