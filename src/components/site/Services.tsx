import { motion } from "framer-motion";
import { Reveal } from "./Reveal";
import { Clock, Scissors } from "lucide-react";
import type { Service } from "@/types/site";
import { formatPrice } from "@/lib/currency";
import { containerPad } from "@/lib/layout";
import { ServicesBackground } from "./ServicesBackground";

const fallbackImages = [
  "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=600&auto=format&fit=crop&q=70",
  "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?w=600&auto=format&fit=crop&q=70",
  "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=600&auto=format&fit=crop&q=70",
  "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?w=600&auto=format&fit=crop&q=70",
  "https://images.unsplash.com/photo-1605497788044-5a32c7078486?w=600&auto=format&fit=crop&q=70",
];

function ServiceCard({ service, index, onBook }: { service: Service; index: number; onBook: () => void }) {
  const image = service.image_url || fallbackImages[index % fallbackImages.length];

  return (
    <motion.button
      type="button"
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 280, damping: 22 }}
      onClick={onBook}
      className="group relative flex h-full w-full flex-col overflow-hidden rounded-xl border border-border/80 bg-card/90 text-right backdrop-blur-sm transition hover:border-gold/50 hover:shadow-md hover:shadow-gold/5"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden shrink-0">
        <img
          src={image}
          alt={service.name}
          className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-background/10" />
        <span className="absolute top-2 left-2 flex size-7 items-center justify-center rounded-full border border-gold/40 bg-background/70 text-gold">
          <Scissors className="size-3.5" />
        </span>
        <div className="absolute inset-x-0 bottom-0 p-2.5 sm:p-3">
          <h3 className="text-xs sm:text-sm font-bold leading-snug text-foreground line-clamp-2">{service.name}</h3>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-2.5 sm:p-3">
        <p className="text-[10px] sm:text-xs text-muted-foreground leading-relaxed line-clamp-2">{service.description}</p>
        <div className="mt-auto pt-2.5 flex items-center justify-between gap-1 border-t border-border/80">
          <div>
            <div className="text-sm sm:text-base font-black gradient-gold-text">{formatPrice(service.price)}</div>
            <div className="flex items-center gap-0.5 text-[10px] text-muted-foreground">
              <Clock className="size-3 text-gold/80" />
              {service.duration_minutes} د
            </div>
          </div>
          <span className="rounded-full border border-gold/40 bg-gold/10 px-2 py-0.5 text-[10px] font-medium text-gold group-hover:bg-gold group-hover:text-primary-foreground transition">
            احجز
          </span>
        </div>
      </div>
    </motion.button>
  );
}

export function Services({ services, onBook }: { services: Service[]; onBook: () => void }) {
  const sorted = [...services].sort((a, b) => a.display_order - b.display_order);

  return (
    <section id="services" dir="rtl" className="relative overflow-hidden py-10 sm:py-12 md:py-14">
      <ServicesBackground />

      <div className={`relative z-10 ${containerPad}`}>
        <Reveal>
          <div className="text-center mb-6 sm:mb-8">
            <span className="text-gold tracking-[0.3em] text-xs">الخدمات</span>
            <h2 className="mt-2 text-2xl sm:text-3xl md:text-4xl font-bold">
              حلاقات <span className="gradient-gold-text">بإتقان</span>
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">اختر الخدمة المناسبة لك</p>
          </div>
        </Reveal>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4 w-full">
          {sorted.map((s, i) => (
            <Reveal key={s.id} delay={i * 0.06}>
              <ServiceCard service={s} index={i} onBook={onBook} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
