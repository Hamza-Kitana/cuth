import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Scissors, Calendar } from "lucide-react";
import { HERO_VIDEO_ID, youtubeThumbnail } from "@/data/videos";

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
    disablekb: "1",
    fs: "0",
  });
  return `https://www.youtube-nocookie.com/embed/${id}?${params}`;
}

function HeroVideoBackground({ scale }: { scale: MotionValue<number> }) {
  const [showVideo, setShowVideo] = useState(true);
  const poster = youtubeThumbnail(HERO_VIDEO_ID, "hq");

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShowVideo(false);
    }
  }, []);

  return (
    <motion.div style={{ scale }} className="absolute inset-0 z-0">
      <img
        src={poster}
        alt=""
        aria-hidden
        className="absolute inset-0 h-full w-full scale-110 object-cover"
        fetchPriority="high"
      />

      {showVideo && (
        <div className="absolute inset-0 overflow-hidden">
          <iframe
            title="خلفية صالون الحلاقة"
            className="pointer-events-none absolute top-1/2 left-1/2 h-[56.25vw] min-h-[115vh] w-[100vw] min-w-[210vh] max-w-none origin-center -translate-x-1/2 -translate-y-1/2 scale-[1.2] sm:scale-[1.35]"
            src={heroVideoSrc(HERO_VIDEO_ID)}
            allow="autoplay; encrypted-media; picture-in-picture"
            referrerPolicy="strict-origin-when-cross-origin"
          />
        </div>
      )}

      {/* تدرّج خفيف أسفل فقط — للنص، بدون سواد من فوق */}
      <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-background/80 to-transparent" />
    </motion.div>
  );
}

export function Hero({ onBook }: { onBook: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);

  return (
    <section ref={ref} id="top" dir="rtl" className="relative min-h-[100svh] h-[100svh] max-h-[900px] sm:max-h-none sm:h-screen w-full overflow-hidden">
      <HeroVideoBackground scale={scale} />

      <motion.div
        style={{ y, opacity }}
        className="relative z-10 h-full w-full px-4 sm:px-6 lg:px-8 xl:px-12 pt-20 sm:pt-24 pb-8 flex flex-col items-center justify-center text-center"
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex items-center gap-2 mb-4 sm:mb-6 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full border border-gold/40 bg-background/50 backdrop-blur-md shadow-lg"
        >
          <Scissors className="size-4 text-gold shrink-0" />
          <span className="text-xs sm:text-sm text-gold/90">منذ 2010 — الحرفة بإتقان</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.1 }}
          className="text-[1.75rem] leading-snug sm:text-5xl md:text-7xl lg:text-8xl font-black sm:leading-tight drop-shadow-[0_2px_24px_rgba(0,0,0,0.8)] w-full"
        >
          صالون <span className="gradient-gold-text">النخبة</span>
          <br />
          <span className="text-lg sm:text-3xl md:text-5xl font-bold text-foreground block mt-1 sm:mt-0">
            حلاقة بطابع كلاسيكي و لمسة عصرية
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-4 sm:mt-6 w-full text-sm sm:text-lg text-foreground/90 drop-shadow-md px-1"
        >
          احجز وقتك أونلاين بثوانٍ، شوف عدد الزبائن الحاليين، و كلّم الحلاق مباشرة.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-6 sm:mt-8 flex flex-col sm:flex-row w-full sm:w-auto max-w-sm sm:max-w-none gap-3 justify-center px-2 sm:px-0"
        >
          <Button size="lg" onClick={onBook} className="w-full sm:w-auto h-11 sm:h-12 bg-gold text-primary-foreground hover:bg-gold/90 font-bold glow-gold">
            <Calendar className="ml-2 size-5" /> احجز موعدك الآن
          </Button>
          <Button size="lg" variant="outline" asChild className="w-full sm:w-auto h-11 sm:h-12 border-gold/50 text-gold hover:bg-gold/10 backdrop-blur-sm bg-background/30">
            <a href="#services">تصفح الخدمات</a>
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="hidden sm:flex absolute bottom-10 left-1/2 -translate-x-1/2 flex-col items-center gap-2 text-gold/70"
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
