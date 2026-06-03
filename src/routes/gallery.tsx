import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowRight, Scissors, Sparkles } from "lucide-react";
import { siteData } from "@/data/site";
import { galleryCuts } from "@/data/gallery-cuts";
import { GalleryCutCard } from "@/components/site/GalleryCutCard";
import { Footer } from "@/components/site/Footer";
import { BookingDialog } from "@/components/site/BookingDialog";
import { Button } from "@/components/ui/button";
import { useSiteState } from "@/hooks/use-site-state";
import { containerPad } from "@/lib/layout";

export const Route = createFileRoute("/gallery")({
  ssr: false,
  head: () => ({
    meta: [
      { title: "معرض القصات — صالون النخبة" },
      { name: "description", content: "شاهد جميع أنواع القصات والخدمات في صالون النخبة مع التفاصيل والفيديو." },
    ],
  }),
  component: GalleryPage,
});

function GalleryPage() {
  const live = useSiteState();
  const [bookOpen, setBookOpen] = useState(false);

  useEffect(() => {
    const hash = window.location.hash.replace("#", "");
    if (!hash) return;
    const t = window.setTimeout(() => {
      document.getElementById(hash)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 120);
    return () => window.clearTimeout(t);
  }, []);

  return (
    <div dir="rtl" className="min-h-screen overflow-x-hidden bg-background text-foreground">
      <header className="sticky top-0 z-40 border-b border-border/60 bg-background/90 backdrop-blur-xl safe-top">
        <div className={`${containerPad} flex items-center justify-between gap-3 py-3 sm:py-4`}>
          <Link to="/" className="flex min-w-0 items-center gap-2 text-sm text-muted-foreground hover:text-gold transition">
            <ArrowRight className="size-4 shrink-0" />
            <span className="truncate">الرئيسية</span>
          </Link>
          <div className="flex items-center gap-2 min-w-0">
            <Scissors className="size-5 text-gold shrink-0" />
            <span className="font-bold gradient-gold-text truncate text-sm sm:text-base">معرض القصات</span>
          </div>
          <Button
            size="sm"
            onClick={() => setBookOpen(true)}
            className="shrink-0 bg-gold text-primary-foreground hover:bg-gold/90 font-bold h-9 px-3 text-xs sm:text-sm"
          >
            احجز
          </Button>
        </div>
      </header>

      <section className="relative overflow-hidden border-b border-border/50 bg-gradient-to-b from-card/30 to-background py-12 sm:py-16">
        <div className={`${containerPad} text-center`}>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/30 bg-gold/10 px-3 py-1 text-xs text-gold">
            <Sparkles className="size-3.5" />
            {galleryCuts.length} أنواع قصات
          </span>
          <h1 className="mt-4 text-3xl sm:text-4xl md:text-5xl font-bold">
            كل <span className="gradient-gold-text">القصات</span> في مكان واحد
          </h1>
          <p className="mt-4 text-sm sm:text-base text-muted-foreground leading-relaxed">
            بطاقات كبيرة مع تفاصيل كل خدمة: المدة، أبرز الخطوات، وفيديو للمعاينة إن وُجد. اختر اللي بناسبك و احجز
            بثوانٍ.
          </p>
        </div>
      </section>

      <main className={`${containerPad} py-10 sm:py-14 space-y-10 sm:space-y-14`}>
        {galleryCuts.map((cut, i) => (
          <GalleryCutCard key={cut.slug} cut={cut} variant="featured" className={i % 2 === 1 ? "md:translate-x-0" : ""} />
        ))}
      </main>

      <section className="border-t border-border bg-card/30 py-10 sm:py-12">
        <div className={`${containerPad} text-center`}>
          <h2 className="text-xl sm:text-2xl font-bold">جاهز لقصة جديدة؟</h2>
          <p className="mt-2 text-sm text-muted-foreground">احجز موعدك و اذكر نوع القصة اللي عجبتك.</p>
          <Button
            size="lg"
            className="mt-6 bg-gold text-primary-foreground hover:bg-gold/90 font-bold"
            onClick={() => setBookOpen(true)}
          >
            احجز موعدك الآن
          </Button>
        </div>
      </section>

      <Footer />
      <BookingDialog
        open={bookOpen}
        onOpenChange={setBookOpen}
        services={siteData.services}
        barbers={siteData.barbers}
        hours={live.hours}
      />
    </div>
  );
}
