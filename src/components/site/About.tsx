import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Reveal } from "./Reveal";
import { Scissors, Award, Users } from "lucide-react";
import { containerPad, sectionPad } from "@/lib/layout";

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

      <div className={`${containerPad} grid md:grid-cols-[1.15fr_0.85fr] gap-8 md:gap-10 lg:gap-12 items-center`}>
        <Reveal>
          <div>
            <span className="text-gold tracking-[0.3em] text-sm sm:text-base">عن المحل</span>
            <h2 className="mt-3 text-4xl sm:text-5xl md:text-6xl font-bold leading-tight">
              مكان <span className="gradient-gold-text">يليق بك</span>
            </h2>
            <p className="mt-4 sm:mt-5 text-base sm:text-lg md:text-xl text-foreground/80 leading-relaxed max-w-2xl">
              صالون النخبة مش مجرد محل حلاقة — هاد المكان الي بتيجي عشان تاخد وقت لحالك،
              تعتني بمظهرك، و تطلع و انت بأفضل حالاتك. فريقنا مختار بعناية و كل أداة معقمة و جاهزة.
            </p>
            <div className="mt-8 sm:mt-10 grid grid-cols-3 gap-3 sm:gap-5">
              {[
                { n: "14+", l: "سنة خبرة", i: Award },
                { n: "12k", l: "زبون سعيد", i: Users },
                { n: "5", l: "خدمات", i: Scissors },
              ].map((s) => (
                <div key={s.l} className="text-center p-3.5 sm:p-5 rounded-xl bg-card border border-border">
                  <s.i className="size-5 sm:size-6 text-gold mx-auto mb-2" />
                  <div className="text-2xl sm:text-3xl font-black gradient-gold-text">{s.n}</div>
                  <div className="text-xs sm:text-sm text-muted-foreground mt-1 leading-tight">{s.l}</div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.2}>
          <div className="perspective-card w-full max-w-[280px] sm:max-w-[320px] md:max-w-none md:mx-auto md:justify-self-center">
            <motion.div
              whileHover={{ rotateY: 8, rotateX: -6, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 200, damping: 18 }}
              className="preserve-3d relative aspect-[4/5] max-h-[300px] sm:max-h-[340px] md:max-h-[380px] rounded-2xl overflow-hidden border border-gold/30 glow-gold"
            >
              <img
                src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=900&auto=format&fit=crop&q=70"
                alt="داخل صالون النخبة"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
              <div className="absolute bottom-3 sm:bottom-5 right-3 sm:right-5 left-3 sm:left-5">
                <div className="text-gold text-xs">جو راقي</div>
                <div className="text-base sm:text-lg font-bold leading-snug">قهوة، موسيقى، و خدمة ملوكية</div>
              </div>
            </motion.div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
