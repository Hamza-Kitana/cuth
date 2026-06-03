import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Scissors, Calendar } from "lucide-react";
import { HERO_VIDEO_ID } from "@/data/videos";

const HERO_POSTER =
  "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?q=80&w=2070&auto=format&fit=crop";

function heroVideoSrc(id: string) {
  const params = new URLSearchParams({
    autoplay: "1",
    mute: "1",
    loop: "1",
    controls: "0",
    modestbranding: "1",
    playsinline: "1",
    rel: "0",
    iv_load_policy: "3",
    playlist: id,
    enablejsapi: "0",
  });
  return `https://www.youtube-nocookie.com/embed/${id}?${params}`;
}

function HeroVideoBackground({ scale }: { scale: MotionValue<number> }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [showVideo, setShowVideo] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setShowVideo(true);
      },
      { threshold: 0.15 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <motion.div ref={containerRef} style={{ scale }} className="absolute inset-0 -z-10">
      <img
        src={HERO_POSTER}
        alt=""
        aria-hidden
        className="absolute inset-0 h-full w-full object-cover"
        fetchPriority="high"
      />

      {showVideo && (
        <div className="absolute inset-0 overflow-hidden">
          <iframe
            title="جو صالون الحلاقة"
            className="pointer-events-none absolute top-1/2 left-1/2 h-[100vh] min-h-[56.25vw] w-[177.78vh] min-w-full -translate-x-1/2 -translate-y-1/2 scale-[1.15]"
            src={heroVideoSrc(HERO_VIDEO_ID)}
            allow="autoplay; encrypted-media; picture-in-picture"
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
          />
        </div>
      )}

      <div className="absolute inset-0 bg-background/50" />
      <div className="absolute inset-0 bg-gradient-to-b from-background/75 via-background/55 to-background" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_25%,var(--background)_88%)]" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-background to-transparent" />
    </motion.div>
  );
}

export function Hero({ onBook }: { onBook: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);

  return (
    <section ref={ref} id="top" dir="rtl" className="relative h-screen min-h-[680px] w-full overflow-hidden">
      <HeroVideoBackground scale={scale} />

      <motion.div
        style={{ y, opacity }}
        className="relative z-10 h-full container mx-auto px-6 flex flex-col items-center justify-center text-center"
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex items-center gap-2 mb-6 px-4 py-2 rounded-full border border-gold/40 bg-background/40 backdrop-blur-md shadow-lg"
        >
          <Scissors className="size-4 text-gold" />
          <span className="text-sm text-gold/90">منذ 2010 — الحرفة بإتقان</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.1 }}
          className="text-5xl md:text-7xl lg:text-8xl font-black leading-tight drop-shadow-sm"
        >
          صالون <span className="gradient-gold-text">النخبة</span>
          <br />
          <span className="text-3xl md:text-5xl font-bold text-foreground/90">حلاقة بطابع كلاسيكي و لمسة عصرية</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-6 max-w-xl text-lg text-foreground/80"
        >
          احجز وقتك أونلاين بثوانٍ، شوف عدد الزبائن الحاليين، و كلّم الحلاق مباشرة.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-8 flex flex-wrap gap-3 justify-center"
        >
          <Button size="lg" onClick={onBook} className="bg-gold text-primary-foreground hover:bg-gold/90 font-bold glow-gold">
            <Calendar className="ml-2 size-5" /> احجز موعدك الآن
          </Button>
          <Button size="lg" variant="outline" asChild className="border-gold/50 text-gold hover:bg-gold/10 backdrop-blur-sm">
            <a href="#services">تصفح الخدمات</a>
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gold/70"
        >
          <span className="text-xs tracking-widest">SCROLL</span>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.6, repeat: Infinity }}
            className="w-px h-10 bg-gradient-to-b from-gold to-transparent"
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
