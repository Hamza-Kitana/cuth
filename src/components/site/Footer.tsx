import { Link } from "@tanstack/react-router";
import { Scissors, Lock } from "lucide-react";

export function Footer() {
  return (
    <footer dir="rtl" className="border-t border-border py-10 bg-background">
      <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-2">
          <Scissors className="size-5 text-gold" />
          <span className="font-bold gradient-gold-text">صالون النخبة</span>
          <span className="text-muted-foreground text-sm">© {new Date().getFullYear()}</span>
        </div>
        <p className="text-sm text-muted-foreground">صُمم بشغف للحلاقين المحترفين.</p>
        <Link
          to="/auth"
          className="flex items-center gap-1 text-xs text-muted-foreground/60 hover:text-gold transition"
          aria-label="دخول صاحب المحل"
        >
          <Lock className="size-3" /> دخول المالك
        </Link>
      </div>
    </footer>
  );
}
