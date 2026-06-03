import { motion } from "framer-motion";
import { Reveal } from "./Reveal";
import { Phone, MessageCircle } from "lucide-react";
import type { Barber } from "@/types/site";
import { Button } from "@/components/ui/button";
import { containerPad } from "@/lib/layout";

const fallbackImages = [
  "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?w=600&auto=format&fit=crop&q=70",
  "https://images.unsplash.com/photo-1605497788044-5a32c7078486?w=600&auto=format&fit=crop&q=70",
  "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?w=600&auto=format&fit=crop&q=70",
];

export function Barbers({ barbers }: { barbers: Barber[] }) {
  return (
    <section id="barbers" dir="rtl" className="py-10 sm:py-12 md:py-14">
      <div className={containerPad}>
        <Reveal>
          <div className="text-center mb-6 sm:mb-8">
            <span className="text-gold tracking-[0.3em] text-xs">الفريق</span>
            <h2 className="mt-2 text-2xl sm:text-3xl md:text-4xl font-bold">
              حلاقين <span className="gradient-gold-text">محترفين</span>
            </h2>
          </div>
        </Reveal>

        <div className="grid gap-3 sm:gap-4 md:grid-cols-3 w-full">
          {barbers.map((b, i) => (
            <Reveal key={b.id} delay={i * 0.08}>
              <motion.div
                whileHover={{ y: -3 }}
                className="group flex gap-3 sm:flex-col rounded-xl overflow-hidden bg-card border border-border hover:border-gold/60 transition-all"
              >
                <div className="relative w-24 sm:w-full shrink-0 sm:shrink aspect-square sm:aspect-[5/4] max-h-[7.5rem] sm:max-h-[11rem] overflow-hidden">
                  <motion.img
                    whileHover={{ scale: 1.04 }}
                    transition={{ duration: 0.5 }}
                    src={b.image_url || fallbackImages[i % fallbackImages.length]}
                    alt={b.name}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent sm:from-background sm:via-background/25" />
                  <div className="absolute bottom-2 right-2 left-2 sm:bottom-3 sm:right-3 sm:left-3 hidden sm:block">
                    <div className="text-gold text-[10px] sm:text-xs">{b.specialty}</div>
                    <div className="text-base sm:text-lg font-bold leading-tight">{b.name}</div>
                  </div>
                </div>

                <div className="flex min-w-0 flex-1 flex-col justify-center py-2.5 pr-1 sm:p-3.5 sm:pt-0">
                  <div className="sm:hidden">
                    <div className="text-gold text-[10px]">{b.specialty}</div>
                    <div className="text-sm font-bold">{b.name}</div>
                  </div>
                  <p className="mt-1 sm:mt-2 text-xs text-muted-foreground leading-relaxed line-clamp-2">{b.bio}</p>
                  <div className="mt-2.5 sm:mt-3 flex gap-1.5 sm:gap-2">
                    <Button asChild size="sm" variant="outline" className="flex-1 h-8 text-xs border-gold/40 hover:bg-gold/10 px-2">
                      <a href={`tel:${b.phone || "+970599000000"}`}>
                        <Phone className="ml-1 size-3.5" /> اتصل
                      </a>
                    </Button>
                    <Button asChild size="sm" className="flex-1 h-8 text-xs bg-emerald-600 hover:bg-emerald-700 px-2">
                      <a
                        href={`https://wa.me/${(b.whatsapp || b.phone || "970599000000").replace(/\D/g, "")}`}
                        target="_blank"
                        rel="noreferrer"
                      >
                        <MessageCircle className="ml-1 size-3.5" /> واتساب
                      </a>
                    </Button>
                  </div>
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
