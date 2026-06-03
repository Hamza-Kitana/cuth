import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import { Sparkles } from "lucide-react";
import { galleryCuts } from "@/data/gallery-cuts";
import { GalleryCutCard } from "@/components/site/GalleryCutCard";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Button } from "@/components/ui/button";
import { useBooking } from "@/contexts/booking";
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
  const { openBooking } = useBooking();

  useEffect(() => {
    const hash = window.location.hash.replace("#", "");
    if (!hash) return;
    const t = window.setTimeout(() => {
      document.getElementById(hash)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 200);
    return () => window.clearTimeout(t);
  }, []);

  return (
    <SiteLayout>
      <section className="relative overflow-hidden border-b border-border/50 bg-gradient-to-b from-card/30 to-background py-10 sm:py-14">
        <div className={`${containerPad} text-center`}>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/30 bg-gold/10 px-3 py-1 text-xs text-gold">
            <Sparkles className="size-3.5" />
            {galleryCuts.length} أنواع قصات
          </span>
          <h1 className="mt-4 text-3xl sm:text-4xl md:text-5xl font-bold">
            كل <span className="gradient-gold-text">القصات</span> في مكان واحد
          </h1>
          <p className="mt-4 text-sm sm:text-base text-muted-foreground leading-relaxed max-w-2xl mx-auto">
            بطاقات كبيرة مع تفاصيل كل خدمة: المدة، أبرز الخطوات، وفيديو للمعاينة إن وُجد.
          </p>
        </div>
      </section>

      <main className={`${containerPad} py-8 sm:py-12 space-y-8 sm:space-y-10`}>
        {galleryCuts.map((cut) => (
          <GalleryCutCard key={cut.slug} cut={cut} variant="featured" />
        ))}
      </main>

      <section className="border-t border-border bg-card/30 py-8 sm:py-10 mb-4">
        <div className={`${containerPad} text-center`}>
          <h2 className="text-xl sm:text-2xl font-bold">جاهز لقصة جديدة؟</h2>
          <p className="mt-2 text-sm text-muted-foreground">احجز موعدك و اذكر نوع القصة اللي عجبتك.</p>
          <Button
            size="lg"
            className="mt-6 bg-gold text-primary-foreground hover:bg-gold/90 font-bold"
            onClick={openBooking}
          >
            احجز موعدك الآن
          </Button>
        </div>
      </section>
    </SiteLayout>
  );
}
