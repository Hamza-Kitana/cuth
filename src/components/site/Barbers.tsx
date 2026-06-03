import { motion } from "framer-motion";
import { Reveal } from "./Reveal";
import { Phone, MessageCircle } from "lucide-react";
import type { Barber } from "@/types/site";
import { Button } from "@/components/ui/button";
import { containerPad, sectionHeaderMb, sectionPad, sectionTitle } from "@/lib/layout";

const fallbackImages = [
  "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?w=600&auto=format&fit=crop&q=70",
  "https://images.unsplash.com/photo-1605497788044-5a32c7078486?w=600&auto=format&fit=crop&q=70",
  "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?w=600&auto=format&fit=crop&q=70",
];

export function Barbers({ barbers }: { barbers: Barber[] }) {
  return (
    <section id="barbers" dir="rtl" className={sectionPad}>
      <div className={containerPad}>
        <Reveal>
          <div className={`text-center ${sectionHeaderMb}`}>
            <span className="text-gold tracking-[0.3em] text-xs">الفريق</span>
            <h2 className={sectionTitle}>
              حلاقين <span className="gradient-gold-text">محترفين</span>
            </h2>
          </div>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-5 sm:gap-8 w-full">
          {barbers.map((b, i) => (
            <Reveal key={b.id} delay={i * 0.1}>
              <motion.div
                whileHover={{ y: -6 }}
                className="group rounded-2xl overflow-hidden bg-card border border-border hover:border-gold/60 transition-all"
              >
                <div className="relative aspect-[3/4] max-h-[360px] sm:max-h-none overflow-hidden">
                  <motion.img
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.7 }}
                    src={b.image_url || fallbackImages[i % fallbackImages.length]}
                    alt={b.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
                  <div className="absolute bottom-4 sm:bottom-5 right-4 sm:right-5 left-4 sm:left-5">
                    <div className="text-gold text-xs sm:text-sm">{b.specialty}</div>
                    <div className="text-xl sm:text-2xl font-bold">{b.name}</div>
                  </div>
                </div>
                <div className="p-4 sm:p-5">
                  <p className="text-sm text-muted-foreground leading-relaxed">{b.bio}</p>
                  <div className="mt-4 flex gap-2">
                    <Button asChild size="sm" variant="outline" className="flex-1 h-10 border-gold/40 hover:bg-gold/10">
                      <a href={`tel:${b.phone || "+970599000000"}`}>
                        <Phone className="ml-1 size-4" /> اتصل
                      </a>
                    </Button>
                    <Button asChild size="sm" className="flex-1 h-10 bg-emerald-600 hover:bg-emerald-700">
                      <a
                        href={`https://wa.me/${(b.whatsapp || b.phone || "970599000000").replace(/\D/g, "")}`}
                        target="_blank"
                        rel="noreferrer"
                      >
                        <MessageCircle className="ml-1 size-4" /> واتساب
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
