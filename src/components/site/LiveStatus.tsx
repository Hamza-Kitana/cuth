import { Reveal } from "./Reveal";
import { Users, Clock, CheckCircle2, AlertCircle } from "lucide-react";
import type { ShopStatus, WorkingHours } from "@/types/site";
import { motion } from "framer-motion";

const dayNames = ["الأحد","الإثنين","الثلاثاء","الأربعاء","الخميس","الجمعة","السبت"];

export function LiveStatus({
  status, hours,
}: { status: ShopStatus | null; hours: WorkingHours[] }) {
  const busy = status?.is_busy ?? false;
  const customers = status?.current_customers ?? 0;
  const today = new Date().getDay();
  const todayHours = hours.find(h => h.day_of_week === today);

  return (
    <section id="status" dir="rtl" className="py-28 bg-gradient-to-b from-card/40 to-background">
      <div className="container mx-auto px-6">
        <Reveal>
          <div className="text-center mb-12">
            <span className="text-gold tracking-[0.3em] text-xs">مباشر الآن</span>
            <h2 className="mt-3 text-4xl md:text-5xl font-bold">
              حالة المحل <span className="gradient-gold-text">الآن</span>
            </h2>
          </div>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          <Reveal>
            <div className="relative p-8 rounded-2xl bg-card border border-border overflow-hidden">
              <motion.div
                animate={{ scale: [1, 1.4, 1], opacity: [0.5, 0, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
                className={`absolute top-6 left-6 size-3 rounded-full ${busy ? "bg-destructive" : "bg-emerald-500"}`}
              />
              <div className={`size-3 rounded-full ${busy ? "bg-destructive" : "bg-emerald-500"} absolute top-6 left-6`} />
              {busy ? <AlertCircle className="size-8 text-destructive mb-3" /> : <CheckCircle2 className="size-8 text-emerald-500 mb-3" />}
              <div className="text-sm text-muted-foreground">الحالة</div>
              <div className="text-2xl font-bold mt-1">{busy ? "مشغول حالياً" : "متوفر للاستقبال"}</div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="p-8 rounded-2xl bg-card border border-gold/30 glow-gold">
              <Users className="size-8 text-gold mb-3" />
              <div className="text-sm text-muted-foreground">الزبائن داخل المحل</div>
              <div className="text-5xl font-black gradient-gold-text mt-1">{customers}</div>
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="p-8 rounded-2xl bg-card border border-border">
              <Clock className="size-8 text-gold mb-3" />
              <div className="text-sm text-muted-foreground">أقرب وقت فاضي</div>
              <div className="text-2xl font-bold mt-1">
                {status?.next_free_at
                  ? new Date(status.next_free_at).toLocaleTimeString("ar", { hour: "2-digit", minute: "2-digit" })
                  : busy ? "خلال ~30 دقيقة" : "فوراً"}
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.3}>
          <div className="mt-12 max-w-5xl mx-auto p-6 rounded-2xl bg-card border border-border">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold">أوقات الدوام</h3>
              {todayHours && (
                <span className="text-sm text-gold">
                  اليوم {todayHours.is_open ? `${todayHours.open_time.slice(0,5)} - ${todayHours.close_time.slice(0,5)}` : "مغلق"}
                </span>
              )}
            </div>
            <div className="grid grid-cols-2 md:grid-cols-7 gap-2">
              {hours.map((h) => (
                <div key={h.day_of_week} className={`p-3 rounded-lg text-center text-sm border ${
                  h.day_of_week === today ? "border-gold bg-gold/10" : "border-border"
                }`}>
                  <div className="font-bold">{dayNames[h.day_of_week]}</div>
                  <div className="text-xs text-muted-foreground mt-1">
                    {h.is_open ? `${h.open_time.slice(0,5)}—${h.close_time.slice(0,5)}` : "مغلق"}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
