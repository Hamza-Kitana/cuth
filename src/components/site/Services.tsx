import { motion } from "framer-motion";
import { Reveal } from "./Reveal";
import { Scissors } from "lucide-react";
import type { Service } from "@/types/site";

export function Services({ services, onBook }: { services: Service[]; onBook: () => void }) {
  return (
    <section id="services" dir="rtl" className="relative py-28 bg-gradient-to-b from-background to-card/40">
      <div className="container mx-auto px-6">
        <Reveal>
          <div className="text-center mb-16">
            <span className="text-gold tracking-[0.3em] text-xs">الخدمات</span>
            <h2 className="mt-3 text-4xl md:text-5xl font-bold">
              حلاقات <span className="gradient-gold-text">بإتقان</span>
            </h2>
            <p className="mt-4 text-muted-foreground">اختر الخدمة المناسبة لك</p>
          </div>
        </Reveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <Reveal key={s.id} delay={i * 0.08}>
              <motion.div
                whileHover={{ y: -8, rotateX: 4, rotateY: -4 }}
                transition={{ type: "spring", stiffness: 250, damping: 20 }}
                className="perspective-card group relative p-7 rounded-2xl bg-card border border-border hover:border-gold/60 transition-colors cursor-pointer h-full"
                onClick={onBook}
              >
                <div className="size-14 rounded-xl bg-gold/10 border border-gold/30 flex items-center justify-center mb-5 group-hover:bg-gold/20 transition">
                  <Scissors className="size-6 text-gold" />
                </div>
                <h3 className="text-xl font-bold">{s.name}</h3>
                <p className="mt-2 text-sm text-muted-foreground min-h-[42px]">{s.description}</p>
                <div className="mt-6 flex items-center justify-between pt-5 border-t border-border">
                  <div>
                    <div className="text-2xl font-black gradient-gold-text">{Number(s.price)} ₪</div>
                    <div className="text-xs text-muted-foreground">{s.duration_minutes} دقيقة</div>
                  </div>
                  <span className="text-sm text-gold opacity-0 group-hover:opacity-100 transition">احجز ←</span>
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
