import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { siteData } from "@/data/site";
import { useSiteState } from "@/hooks/use-site-state";
import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { About } from "@/components/site/About";
import { Services } from "@/components/site/Services";
import { Barbers } from "@/components/site/Barbers";
import { LiveStatus } from "@/components/site/LiveStatus";
import { Gallery } from "@/components/site/Gallery";
import { Location } from "@/components/site/Location";
import { Footer } from "@/components/site/Footer";
import { BookingDialog } from "@/components/site/BookingDialog";

export const Route = createFileRoute("/")({
  ssr: false,
  head: () => ({
    meta: [
      { title: "صالون النخبة — حلاقة بطابع كلاسيكي و لمسة عصرية" },
      { name: "description", content: "احجز موعدك في صالون النخبة أونلاين، شاهد حالة المحل مباشرة، تواصل مع الحلاقين." },
      { property: "og:title", content: "صالون النخبة" },
      { property: "og:description", content: "حلاقة احترافية مع نظام حجز سهل ومباشر." },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  const live = useSiteState();
  const [bookOpen, setBookOpen] = useState(false);
  const onBook = () => setBookOpen(true);

  return (
    <div className="min-h-screen overflow-x-hidden bg-background text-foreground">
      <Navbar onBook={onBook} />
      <Hero onBook={onBook} />
      <About />
      <Services services={siteData.services} onBook={onBook} />
      <Barbers barbers={siteData.barbers} />
      <LiveStatus status={live.status} hours={live.hours} />
      <Gallery />
      <Location />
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
