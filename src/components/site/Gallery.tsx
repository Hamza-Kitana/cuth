import { Link } from "@tanstack/react-router";
import { ArrowLeft, ChevronLeft, ChevronRight, Film, Sparkles } from "lucide-react";
import { useRef } from "react";
import { Reveal } from "./Reveal";
import { GalleryCutCard } from "./GalleryCutCard";
import { galleryCuts } from "@/data/gallery-cuts";
import { Button } from "@/components/ui/button";
import { containerPad } from "@/lib/layout";

export function Gallery() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const videoCount = galleryCuts.filter((c) => c.videoId).length;

  const scroll = (dir: "prev" | "next") => {
    const el = scrollRef.current;
    if (!el) return;
    const first = el.firstElementChild as HTMLElement | null;
    const step = (first?.offsetWidth ?? 200) + 16;
    el.scrollBy({ left: dir === "next" ? step : -step, behavior: "smooth" });
  };

  return (
    <section id="gallery" dir="rtl" className="relative overflow-hidden py-10 sm:py-12 md:py-14 bg-gradient-to-b from-card/25 via-background to-background">
      <div className="pointer-events-none absolute inset-0 opacity-[0.04]" aria-hidden>
        <div className="absolute -top-24 -right-24 size-64 rounded-full border border-gold" />
        <div className="absolute -bottom-16 -left-16 size-48 rounded-full border border-gold" />
      </div>

      <div className={`relative z-10 ${containerPad}`}>
        <Reveal>
          <div className="text-center mb-6 sm:mb-8">
            <span className="text-gold tracking-[0.3em] text-xs">معرض</span>
            <h2 className="mt-2 text-2xl sm:text-3xl md:text-4xl font-bold">
              لحظات من <span className="gradient-gold-text">صالوننا</span>
            </h2>
            <p className="mt-2 text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              لقطات من شغلنا الحقيقي — صور، فيديوهات صامتة، وتفاصيل كل نوع قصة قبل ما تحجز.
            </p>
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/30 bg-gold/10 px-3 py-1 text-xs text-gold">
                <Sparkles className="size-3.5" />
                {galleryCuts.length} أنواع قصات
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card/60 px-3 py-1 text-xs text-muted-foreground">
                <Film className="size-3.5 text-gold/80" />
                {videoCount} فيديوهات للمعاينة
              </span>
            </div>
          </div>
        </Reveal>

        {/* شبكة كاملة — تابلت وكمبيوتر */}
        <Reveal delay={0.05}>
          <div className="hidden sm:grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {galleryCuts.map((cut) => (
              <GalleryCutCard key={cut.slug} cut={cut} variant="preview" />
            ))}
          </div>
        </Reveal>

        {/* رول أفقي — جوال */}
        <Reveal delay={0.05}>
          <div className="sm:hidden relative">
            <div className="mb-3 flex items-center justify-between gap-2">
              <span className="text-xs text-muted-foreground">اسحب لمشاهدة الكل</span>
              <div className="flex gap-1.5">
                <button
                  type="button"
                  onClick={() => scroll("prev")}
                  className="flex size-8 items-center justify-center rounded-full border border-border bg-card/80 hover:border-gold/50 hover:text-gold transition"
                  aria-label="التالي"
                >
                  <ChevronRight className="size-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scroll("next")}
                  className="flex size-8 items-center justify-center rounded-full border border-border bg-card/80 hover:border-gold/50 hover:text-gold transition"
                  aria-label="السابق"
                >
                  <ChevronLeft className="size-4" />
                </button>
              </div>
            </div>
            <div
              ref={scrollRef}
              dir="rtl"
              className="gallery-scroll flex gap-3 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-2 -mx-4 px-4"
            >
              {galleryCuts.map((cut) => (
                <GalleryCutCard
                  key={cut.slug}
                  cut={cut}
                  variant="preview"
                  className="w-[72vw] max-w-[17rem] shrink-0 snap-start"
                />
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.12}>
          <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Button
              asChild
              size="lg"
              className="w-full sm:w-auto h-11 bg-gold text-primary-foreground hover:bg-gold/90 font-bold px-8"
            >
              <Link to="/gallery">
                مشاهدة المعرض الكامل
                <ArrowLeft className="mr-2 size-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="w-full sm:w-auto h-11 border-gold/40 text-gold hover:bg-gold/10">
              <Link to="/gallery">كل القصات والفيديوهات</Link>
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
