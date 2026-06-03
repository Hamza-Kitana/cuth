import { motion } from "framer-motion";
import { Reveal } from "./Reveal";
import { Scissors } from "lucide-react";
import type { Service } from "@/types/site";
import { formatPrice } from "@/lib/currency";
import { containerPad, sectionHeaderMb, sectionPad, sectionTitle } from "@/lib/layout";
import { ServicesBackground } from "./ServicesBackground";

export function Services({ services, onBook }: { services: Service[]; onBook: () => void }) {
  return (
    <section id="services" dir="rtl" className={`relative overflow-hidden ${sectionPad}`}>
      <ServicesBackground />

      <div className={`relative z-10 ${containerPad}`}>
        <Reveal>
          <div className={`text-center ${sectionHeaderMb}`}>
            <span className="text-gold tracking-[0.3em] text-xs">الخدمات</span>
            <h2 className={sectionTitle}>
              حلاقات <span className="gradient-gold-text">بإتقان</span>
            </h2>
            <p className="mt-3 sm:mt-4 text-sm sm:text-base text-muted-foreground">اختر الخدمة المناسبة لك</p>
          </div>
        </Reveal>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-6 w-full">
          {services.map((s, i) => (
            <Reveal key={s.id} delay={i * 0.08}>
              <motion.div
                whileHover={{ y: -6 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 250, damping: 20 }}
                className="group relative p-5 sm:p-7 rounded-2xl bg-card/90 backdrop-blur-sm border border-border hover:border-gold/60 transition-colors cursor-pointer h-full active:bg-card/80 shadow-sm"
                onClick={onBook}
              >
                <div className="size-12 sm:size-14 rounded-xl bg-gold/10 border border-gold/30 flex items-center justify-center mb-4 sm:mb-5 group-hover:bg-gold/20 transition">
                  <Scissors className="size-5 sm:size-6 text-gold" />
                </div>
                <h3 className="text-lg sm:text-xl font-bold">{s.name}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{s.description}</p>
                <div className="mt-5 sm:mt-6 flex items-center justify-between pt-4 sm:pt-5 border-t border-border">
                  <div>
                    <div className="text-xl sm:text-2xl font-black gradient-gold-text">{formatPrice(s.price)}</div>
                    <div className="text-xs text-muted-foreground">{s.duration_minutes} دقيقة</div>
                  </div>
                  <span className="text-sm text-gold sm:opacity-0 sm:group-hover:opacity-100 transition">احجز ←</span>
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
