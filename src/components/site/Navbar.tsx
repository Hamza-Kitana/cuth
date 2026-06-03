import { useEffect, useState } from "react";
import { Scissors } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Navbar({ onBook }: { onBook: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: "#about", label: "عن المحل" },
    { href: "#services", label: "الحلاقات" },
    { href: "#barbers", label: "الحلاقين" },
    { href: "#status", label: "الحالة الآن" },
    { href: "#location", label: "الموقع" },
  ];

  return (
    <header
      dir="rtl"
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-background/80 backdrop-blur-xl border-b border-border/60 py-3" : "bg-transparent py-5"
      }`}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-2">
          <Scissors className="size-6 text-gold" />
          <span className="text-xl font-bold gradient-gold-text">صالون النخبة</span>
        </a>
        <nav className="hidden md:flex items-center gap-7 text-sm">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-foreground/80 hover:text-gold transition-colors">
              {l.label}
            </a>
          ))}
        </nav>
        <Button onClick={onBook} className="bg-gold text-primary-foreground hover:bg-gold/90 font-bold">
          احجز الآن
        </Button>
      </div>
    </header>
  );
}
