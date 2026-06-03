import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, Scissors } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger, SheetClose } from "@/components/ui/sheet";
import { NavLink } from "./NavLink";
import { ShopOpenBadge } from "./ShopOpenBadge";
import { useSiteState } from "@/hooks/use-site-state";

const links = [
  { href: "#about", label: "عن المحل" },
  { href: "#services", label: "الحلاقات" },
  { href: "/prices", label: "قائمة الأسعار", isRoute: true as const },
  { href: "#barbers", label: "الحلاقين" },
  { href: "/gallery", label: "المعرض", isRoute: true as const },
  { href: "#status", label: "الحالة الآن" },
  { href: "#location", label: "الموقع" },
];

const linkClass = "text-foreground/80 hover:text-gold transition-colors whitespace-nowrap";
const sheetLinkClass =
  "rounded-lg px-4 py-3.5 text-base text-foreground/90 hover:bg-gold/10 hover:text-gold transition-colors block";

export function Navbar({ onBook }: { onBook: () => void }) {
  const live = useSiteState();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const solid = !isHome || scrolled;

  const closeAnd = (fn?: () => void) => {
    setOpen(false);
    fn?.();
  };

  return (
    <header
      dir="rtl"
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 safe-top ${
        solid ? "bg-background/90 backdrop-blur-xl border-b border-border/60 py-2.5 sm:py-3" : "bg-transparent py-3 sm:py-5"
      }`}
    >
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12 2xl:px-16 flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2 sm:gap-3 shrink-0">
          <Link to="/" className="flex min-w-0 items-center gap-2">
            <Scissors className="size-5 sm:size-6 text-gold shrink-0" />
            <span className="text-base sm:text-xl font-bold gradient-gold-text truncate">صالون النخبة</span>
          </Link>
          <ShopOpenBadge hours={live.hours} compact className="inline-flex shrink-0" />
        </div>

        <nav className="hidden lg:flex items-center gap-5 xl:gap-6 text-sm">
          {links.map((l) => (
            <NavLink key={l.href} href={l.href} label={l.label} isRoute={"isRoute" in l && l.isRoute} className={linkClass} />
          ))}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <Button
            onClick={onBook}
            size="sm"
            className="hidden sm:inline-flex bg-gold text-primary-foreground hover:bg-gold/90 font-bold h-10 px-4"
          >
            احجز الآن
          </Button>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                className="lg:hidden size-9 sm:size-10 border-gold/40 bg-background/60 backdrop-blur-sm"
                aria-label="فتح القائمة"
              >
                <Menu className="size-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-[min(100vw-2rem,20rem)] p-0 flex flex-col" dir="rtl">
              <SheetHeader className="p-5 border-b border-border text-right space-y-3">
                <SheetTitle className="flex items-center gap-2 text-lg">
                  <Scissors className="size-5 text-gold" />
                  صالون النخبة
                </SheetTitle>
                <ShopOpenBadge hours={live.hours} className="w-fit" />
              </SheetHeader>
              <nav className="flex flex-col p-3 gap-1 flex-1 overflow-y-auto">
                {links.map((l) => (
                  <SheetClose key={l.href} asChild>
                    <NavLink
                      href={l.href}
                      label={l.label}
                      isRoute={"isRoute" in l && l.isRoute}
                      className={sheetLinkClass}
                    />
                  </SheetClose>
                ))}
              </nav>
              <div className="p-4 border-t border-border safe-bottom flex flex-col gap-2">
                <SheetClose asChild>
                  <Button
                    onClick={() => closeAnd(onBook)}
                    className="w-full h-11 bg-gold text-primary-foreground hover:bg-gold/90 font-bold"
                  >
                    احجز الآن
                  </Button>
                </SheetClose>
              </div>
            </SheetContent>
          </Sheet>

          <Button
            onClick={onBook}
            size="sm"
            className="sm:hidden bg-gold text-primary-foreground hover:bg-gold/90 font-bold h-9 px-3 text-xs"
          >
            احجز
          </Button>
        </div>
      </div>
    </header>
  );
}
