import { useState, type ReactNode } from "react";
import { siteData } from "@/data/site";
import { useSiteState } from "@/hooks/use-site-state";
import { BookingContext } from "@/contexts/booking";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { BookingDialog } from "./BookingDialog";

type SiteLayoutProps = {
  children: ReactNode;
  /** الصفحة الرئيسية — بدون مسافة تحت الشريط (الهيرو يغطيها) */
  home?: boolean;
  showFooter?: boolean;
};

export function SiteLayout({ children, home = false, showFooter = true }: SiteLayoutProps) {
  const live = useSiteState();
  const [bookOpen, setBookOpen] = useState(false);
  const openBooking = () => setBookOpen(true);

  return (
    <BookingContext.Provider value={{ openBooking }}>
      <div className="min-h-screen overflow-x-hidden bg-background text-foreground" dir="rtl">
        <Navbar onBook={openBooking} />
        {!home && <div className="h-[4.25rem] sm:h-[5rem] shrink-0" aria-hidden />}
        {children}
        {showFooter && <Footer />}
        <BookingDialog
          open={bookOpen}
          onOpenChange={setBookOpen}
          services={siteData.services}
          barbers={siteData.barbers}
          hours={live.hours}
        />
      </div>
    </BookingContext.Provider>
  );
}
