import { createFileRoute } from "@tanstack/react-router";
import { useMemo } from "react";
import { Banknote, Clock } from "lucide-react";
import { siteData } from "@/data/site";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useBooking } from "@/contexts/booking";
import { containerPad } from "@/lib/layout";
import { CURRENCY_NAME, CURRENCY_SYMBOL, formatPrice } from "@/lib/currency";

export const Route = createFileRoute("/prices")({
  ssr: false,
  head: () => ({
    meta: [
      { title: "قائمة الأسعار — صالون النخبة" },
      { name: "description", content: "أسعار خدمات الحلاقة في صالون النخبة — قصات، فيد، حلاقة ذقن، وباقات." },
    ],
  }),
  component: PricesPage,
});

function PricesPage() {
  const { openBooking } = useBooking();

  const services = useMemo(
    () => [...siteData.services].sort((a, b) => a.display_order - b.display_order),
    [],
  );

  return (
    <SiteLayout>
      <section className="border-b border-border/50 bg-gradient-to-b from-card/30 to-background py-8 sm:py-12">
        <div className={`${containerPad} text-center`}>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/30 bg-gold/10 px-3 py-1 text-xs text-gold">
            <Banknote className="size-3.5" />
            أسعار شفافة
          </span>
          <h1 className="mt-4 text-3xl sm:text-4xl font-bold">
            قائمة <span className="gradient-gold-text">الأسعار</span>
          </h1>
          <p className="mt-3 text-sm sm:text-base text-muted-foreground leading-relaxed">
            كل الأسعار بـ{CURRENCY_NAME} ({CURRENCY_SYMBOL}). المدة تقريبية حسب ازدحام المحل.
          </p>
        </div>
      </section>

      <main className={`${containerPad} py-6 sm:py-10`}>
        <div className="rounded-2xl border border-border/80 bg-card/40 overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="border-border/80 hover:bg-transparent">
                  <TableHead className="text-right h-12 px-4 sm:px-6 text-foreground font-bold">الخدمة</TableHead>
                  <TableHead className="text-right h-12 px-4 hidden sm:table-cell text-foreground font-bold">التفاصيل</TableHead>
                  <TableHead className="text-center h-12 px-3 sm:px-4 text-foreground font-bold whitespace-nowrap">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="size-3.5 text-gold" />
                      المدة
                    </span>
                  </TableHead>
                  <TableHead className="text-left h-12 px-4 sm:px-6 text-foreground font-bold whitespace-nowrap">السعر</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {services.map((s) => (
                  <TableRow key={s.id} className="border-border/60 hover:bg-gold/5">
                    <TableCell className="text-right px-4 sm:px-6 py-4 font-semibold align-top">
                      {s.name}
                      <p className="sm:hidden mt-1 text-xs font-normal text-muted-foreground leading-relaxed">
                        {s.description}
                      </p>
                    </TableCell>
                    <TableCell className="text-right px-4 hidden sm:table-cell py-4 text-muted-foreground align-top">
                      {s.description}
                    </TableCell>
                    <TableCell className="text-center px-3 sm:px-4 py-4 text-muted-foreground whitespace-nowrap align-top">
                      {s.duration_minutes} د
                    </TableCell>
                    <TableCell className="text-left px-4 sm:px-6 py-4 align-top">
                      <span className="text-lg sm:text-xl font-black gradient-gold-text">{formatPrice(s.price)}</span>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>

        <p className="mt-4 text-center text-xs text-muted-foreground">
          {services.length} خدمات · للاستفسار عن عروض خاصة تواصل معنا عند الحجز
        </p>

        <div className="mt-6 sm:mt-8 flex justify-center">
          <Button
            size="lg"
            className="bg-gold text-primary-foreground hover:bg-gold/90 font-bold"
            onClick={openBooking}
          >
            احجز موعدك الآن
          </Button>
        </div>
      </main>
    </SiteLayout>
  );
}
