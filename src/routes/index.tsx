import { createFileRoute, useRouterState } from "@tanstack/react-router";
import { useEffect } from "react";
import { siteData } from "@/data/site";
import { useSiteState } from "@/hooks/use-site-state";
import { useBooking } from "@/contexts/booking";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Hero } from "@/components/site/Hero";
import { About } from "@/components/site/About";
import { Services } from "@/components/site/Services";
import { Barbers } from "@/components/site/Barbers";
import { LiveStatus } from "@/components/site/LiveStatus";
import { Gallery } from "@/components/site/Gallery";
import { Location } from "@/components/site/Location";
import { Footer } from "@/components/site/Footer";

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

  return (
    <SiteLayout home showFooter={false}>
      <HomeSections status={live.status} hours={live.hours} />
      <Footer />
    </SiteLayout>
  );
}

function HomeSections({
  status,
  hours,
}: {
  status: ReturnType<typeof useSiteState>["status"];
  hours: ReturnType<typeof useSiteState>["hours"];
}) {
  const { openBooking } = useBooking();
  const hash = useRouterState({ select: (s) => s.location.hash });

  useEffect(() => {
    const id = hash.replace("#", "");
    if (!id) return;
    const t = window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 150);
    return () => window.clearTimeout(t);
  }, [hash]);

  return (
    <>
      <Hero onBook={openBooking} />
      <About />
      <Services services={siteData.services} onBook={openBooking} />
      <Barbers barbers={siteData.barbers} />
      <LiveStatus status={status} hours={hours} />
      <Gallery />
      <Location />
    </>
  );
}
