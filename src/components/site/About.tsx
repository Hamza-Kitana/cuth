import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Reveal } from "./Reveal";
import { Scissors, Award, Users } from "lucide-react";
import { containerPad, sectionLead, sectionPad, sectionTitle } from "@/lib/layout";

export function About() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const rotate = useTransform(scrollYProgress, [0, 1], [-15, 25]);
  const y = useTransform(scrollYProgress, [0, 1], [80, -80]);

  return (
    <section id="about" ref={ref} dir="rtl" className={`relative ${sectionPad} overflow-hidden`}>
      <motion.div
        style={{ rotate, y }}
        className="absolute -right-20 top-20 hidden md:block size-[420px] rounded-full border border-gold/20 pointer-events-none"
      >
        <div className="absolute inset-8 rounded-full border border-gold/10" />
        <div className="absolute inset-20 rounded-full border border-gold/10" />
        <Scissors className="absolute top-6 left-1/2 -translate-x-1/2 size-8 text-gold/60" />
      </motion.div>

      <div className={`${containerPad} grid md:grid-cols-2 gap-8 md:gap-14 items-center`}>
        <Reveal>
          <div>
            <span className="text-gold tracking-[0.3em] text-xs">عن المحل</span>
            <h2 className={sectionTitle}>
              مكان <span className="gradient-gold-text">يليق بك</span>
            </h2>
            <p className={`${sectionLead} text-foreground/75`}>
              صالون النخبة مش مجرد محل حلاقة — هاد المكان الي بتيجي عشان تاخد وقت لحالك،
              تعتني بمظهرك، و تطلع و انت بأفضل حالاتك. فريقنا مختار بعناية و كل أداة معقمة و جاهزة.
            </p>
            <div className="mt-8 sm:mt-10 grid grid-cols-3 gap-3 sm:gap-6">
              {[
                { n: "14+", l: "سنة خبرة", i: Award },
                { n: "12k", l: "زبون سعيد", i: Users },
                { n: "5", l: "خدمات", i: Scissors },
              ].map((s) => (
                <div key={s.l} className="text-center p-3 sm:p-4 rounded-xl bg-card border border-border">
                  <s.i className="size-4 sm:size-5 text-gold mx-auto mb-1.5 sm:mb-2" />
                  <div className="text-xl sm:text-2xl font-black gradient-gold-text">{s.n}</div>
                  <div className="text-[10px] sm:text-xs text-muted-foreground mt-0.5 sm:mt-1 leading-tight">{s.l}</div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.2}>
          <div className="perspective-card w-full">
            <motion.div
              whileHover={{ rotateY: 8, rotateX: -6, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 200, damping: 18 }}
              className="preserve-3d relative aspect-[4/5] max-h-[420px] sm:max-h-none rounded-2xl overflow-hidden border border-gold/30 glow-gold"
            >
              <img
                src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=900&auto=format&fit=crop&q=70"
                alt="داخل صالون النخبة"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
              <div className="absolute bottom-4 sm:bottom-6 right-4 sm:right-6 left-4 sm:left-6">
                <div className="text-gold text-xs sm:text-sm">جو راقي</div>
                <div className="text-lg sm:text-2xl font-bold leading-snug">قهوة، موسيقى، و خدمة ملوكية</div>
              </div>
            </motion.div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
