import { Reveal } from "./Reveal";
import { MapPin, Phone, Mail } from "lucide-react";
import { containerPad, sectionLead, sectionPad, sectionTitle } from "@/lib/layout";

export function Location() {
  return (
    <section id="location" dir="rtl" className={`${sectionPad} bg-gradient-to-b from-background to-card/40`}>
      <div className={`${containerPad} grid md:grid-cols-2 gap-6 md:gap-10 items-stretch`}>
        <Reveal>
          <div className="h-full p-5 sm:p-8 rounded-2xl bg-card border border-border">
            <span className="text-gold tracking-[0.3em] text-xs">الموقع</span>
            <h2 className={sectionTitle}>زورونا</h2>
            <p className={`${sectionLead} mt-2`}>نحن في قلب المدينة، تعالوا تفضلوا على فنجان قهوة وحلاقة ملوكية.</p>
            <ul className="mt-6 sm:mt-8 space-y-4 sm:space-y-5">
              <li className="flex items-start gap-3">
                <MapPin className="size-5 text-gold mt-0.5 shrink-0" />
                <div>
                  <div className="font-bold text-sm sm:text-base">العنوان</div>
                  <div className="text-muted-foreground text-sm">شارع الرشيد، رام الله — فلسطين</div>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="size-5 text-gold mt-0.5 shrink-0" />
                <div>
                  <div className="font-bold text-sm sm:text-base">الهاتف</div>
                  <a href="tel:+970599000000" className="text-muted-foreground text-sm hover:text-gold">
                    +970 599 000 000
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="size-5 text-gold mt-0.5 shrink-0" />
                <div>
                  <div className="font-bold text-sm sm:text-base">البريد</div>
                  <a href="mailto:info@elitebarber.ps" className="text-muted-foreground text-sm hover:text-gold break-all">
                    info@elitebarber.ps
                  </a>
                </div>
              </li>
            </ul>
          </div>
        </Reveal>
        <Reveal delay={0.15}>
          <div className="h-[min(50vh,280px)] sm:h-[320px] md:h-full md:min-h-[380px] rounded-2xl overflow-hidden border border-border">
            <iframe
              title="map"
              className="w-full h-full"
              src="https://www.google.com/maps?q=Ramallah&output=embed"
              loading="lazy"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
