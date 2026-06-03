import { motion } from "framer-motion";
import { Reveal } from "./Reveal";
import { Phone, MessageCircle } from "lucide-react";
import type { Barber } from "@/types/site";
import { Button } from "@/components/ui/button";

const fallbackImages = [
  "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?w=600&auto=format&fit=crop&q=70",
  "https://images.unsplash.com/photo-1605497788044-5a32c7078486?w=600&auto=format&fit=crop&q=70",
  "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?w=600&auto=format&fit=crop&q=70",
];

export function Barbers({ barbers }: { barbers: Barber[] }) {
  return (
    <section id="barbers" dir="rtl" className="py-28">
      <div className="container mx-auto px-6">
        <Reveal>
          <div className="text-center mb-16">
            <span className="text-gold tracking-[0.3em] text-xs">الفريق</span>
            <h2 className="mt-3 text-4xl md:text-5xl font-bold">
              حلاقين <span className="gradient-gold-text">محترفين</span>
            </h2>
          </div>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-8">
          {barbers.map((b, i) => (
            <Reveal key={b.id} delay={i * 0.1}>
              <motion.div
                whileHover={{ y: -10 }}
                className="group rounded-2xl overflow-hidden bg-card border border-border hover:border-gold/60 transition-all"
              >
                <div className="relative aspect-[3/4] overflow-hidden">
                  <motion.img
                    whileHover={{ scale: 1.08 }}
                    transition={{ duration: 0.7 }}
                    src={b.image_url || fallbackImages[i % fallbackImages.length]}
                    alt={b.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
                  <div className="absolute bottom-5 right-5 left-5">
                    <div className="text-gold text-sm">{b.specialty}</div>
                    <div className="text-2xl font-bold">{b.name}</div>
                  </div>
                </div>
                <div className="p-5">
                  <p className="text-sm text-muted-foreground min-h-[40px]">{b.bio}</p>
                  <div className="mt-4 flex gap-2">
                    <Button asChild size="sm" variant="outline" className="flex-1 border-gold/40 hover:bg-gold/10">
                      <a href={`tel:${b.phone || "+970599000000"}`}>
                        <Phone className="ml-1 size-4" /> اتصل
                      </a>
                    </Button>
                    <Button asChild size="sm" className="flex-1 bg-emerald-600 hover:bg-emerald-700">
                      <a
                        href={`https://wa.me/${(b.whatsapp || b.phone || "970599000000").replace(/\D/g, "")}`}
                        target="_blank" rel="noreferrer"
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
