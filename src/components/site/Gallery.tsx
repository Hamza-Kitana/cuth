import { Link } from "@tanstack/react-router";
import { ArrowLeft, ChevronLeft, ChevronRight } from "lucide-react";
import { useRef } from "react";
import { Reveal } from "./Reveal";
import { GalleryCutCard } from "./GalleryCutCard";
import { galleryCuts } from "@/data/gallery-cuts";
import { Button } from "@/components/ui/button";
import { containerPad, sectionHeaderMb, sectionLead, sectionPad, sectionTitle } from "@/lib/layout";

export function Gallery() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: "prev" | "next") => {
    const el = scrollRef.current;
    if (!el) return;
    const first = el.firstElementChild as HTMLElement | null;
    const step = (first?.offsetWidth ?? 152) + 12;
    el.scrollBy({ left: dir === "next" ? step : -step, behavior: "smooth" });
  };

  return (
    <section id="gallery" dir="rtl" className={`${sectionPad} bg-gradient-to-b from-card/20 to-background`}>
      <div className={containerPad}>
        <Reveal>
          <div className={`text-center ${sectionHeaderMb}`}>
            <span className="text-gold tracking-[0.3em] text-xs">معرض</span>
            <h2 className={sectionTitle}>
              لحظات من <span className="gradient-gold-text">صالوننا</span>
            </h2>
            <p className={sectionLead}>
              مرّر ليشوف أنواع القصات — صور حقيقية مع اسم كل خدمة. للتفاصيل والفيديوهات، افتح المعرض الكامل.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.05}>
          <div className="relative">
            <div className="mb-3 flex items-center justify-between gap-2 px-0.5">
              <span className="text-xs text-muted-foreground">اسحب لليسار أو لليمين</span>
              <div className="flex gap-1.5">
                <button
                  type="button"
                  onClick={() => scroll("prev")}
                  className="flex size-8 items-center justify-center rounded-full border border-border bg-card/80 text-foreground/80 hover:border-gold/50 hover:text-gold transition"
                  aria-label="التالي"
                >
                  <ChevronRight className="size-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scroll("next")}
                  className="flex size-8 items-center justify-center rounded-full border border-border bg-card/80 text-foreground/80 hover:border-gold/50 hover:text-gold transition"
                  aria-label="السابق"
                >
                  <ChevronLeft className="size-4" />
                </button>
              </div>
            </div>

            <div
              ref={scrollRef}
              dir="rtl"
              className="gallery-scroll flex flex-row gap-3 sm:gap-4 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-3 -mx-4 sm:-mx-6 lg:-mx-8 xl:-mx-12 2xl:-mx-16 px-4 sm:px-6 lg:px-8 xl:px-12 2xl:px-16"
            >
              {galleryCuts.map((cut) => (
                <GalleryCutCard key={cut.slug} cut={cut} variant="compact" />
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="mt-8 flex justify-center">
            <Button
              asChild
              size="lg"
              variant="outline"
              className="h-11 border-gold/50 text-gold hover:bg-gold/10 px-6"
            >
              <Link to="/gallery">
                مشاهدة المزيد
                <ArrowLeft className="mr-2 size-4" />
              </Link>
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
