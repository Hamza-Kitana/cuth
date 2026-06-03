import { Link } from "@tanstack/react-router";
import { Scissors, Lock } from "lucide-react";
import { containerPad } from "@/lib/layout";

export function Footer() {
  return (
    <footer dir="rtl" className="border-t border-border py-8 sm:py-10 bg-background safe-bottom">
      <div className={`${containerPad} flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-6 text-center sm:text-right`}>
        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
          <Scissors className="size-5 text-gold shrink-0" />
          <span className="font-bold gradient-gold-text">صالون النخبة</span>
          <span className="text-muted-foreground text-sm">© {new Date().getFullYear()}</span>
        </div>
        <p className="text-sm text-muted-foreground">صُمم بشغف للحلاقين المحترفين.</p>
        <Link
          to="/auth"
          className="flex items-center justify-center gap-1 text-xs text-muted-foreground/60 hover:text-gold transition min-h-10 px-2"
          aria-label="دخول صاحب المحل"
        >
          <Lock className="size-3" /> دخول المالك
        </Link>
      </div>
    </footer>
  );
}
