import { Reveal } from "./Reveal";
import { MapPin, Phone, Mail } from "lucide-react";

export function Location() {
  return (
    <section id="location" dir="rtl" className="py-28 bg-gradient-to-b from-background to-card/40">
      <div className="container mx-auto px-6 grid md:grid-cols-2 gap-10 items-stretch">
        <Reveal>
          <div className="h-full p-8 rounded-2xl bg-card border border-border">
            <span className="text-gold tracking-[0.3em] text-xs">الموقع</span>
            <h2 className="mt-3 text-4xl font-bold">زورونا</h2>
            <p className="mt-4 text-muted-foreground">نحن في قلب المدينة، تعالوا تفضلوا على فنجان قهوة وحلاقة ملوكية.</p>
            <ul className="mt-8 space-y-5">
              <li className="flex items-start gap-3">
                <MapPin className="size-5 text-gold mt-1" />
                <div>
                  <div className="font-bold">العنوان</div>
                  <div className="text-muted-foreground text-sm">شارع الرشيد، رام الله — فلسطين</div>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="size-5 text-gold mt-1" />
                <div>
                  <div className="font-bold">الهاتف</div>
                  <a href="tel:+970599000000" className="text-muted-foreground text-sm hover:text-gold">+970 599 000 000</a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="size-5 text-gold mt-1" />
                <div>
                  <div className="font-bold">البريد</div>
                  <a href="mailto:info@elitebarber.ps" className="text-muted-foreground text-sm hover:text-gold">info@elitebarber.ps</a>
                </div>
              </li>
            </ul>
          </div>
        </Reveal>
        <Reveal delay={0.15}>
          <div className="h-full min-h-[380px] rounded-2xl overflow-hidden border border-border">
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
