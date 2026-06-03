import { Scissors } from "lucide-react";

const floatingScissors = [
  { top: "6%", right: "8%", size: 56, rotate: -18, delay: "0s", duration: "22s" },
  { top: "18%", left: "4%", size: 40, rotate: 24, delay: "2s", duration: "18s" },
  { top: "42%", right: "3%", size: 72, rotate: -8, delay: "4s", duration: "26s" },
  { top: "55%", left: "12%", size: 48, rotate: 32, delay: "1s", duration: "20s" },
  { top: "72%", right: "14%", size: 44, rotate: -28, delay: "3s", duration: "24s" },
  { top: "85%", left: "6%", size: 36, rotate: 12, delay: "5s", duration: "19s" },
  { top: "30%", left: "45%", size: 28, rotate: -35, delay: "6s", duration: "16s" },
  { top: "68%", right: "42%", size: 32, rotate: 20, delay: "7s", duration: "21s" },
] as const;

export function ServicesBackground() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* خطوط صالون (بول حلاقة بألوان الموقع) */}
      <div className="services-bg-stripes absolute -inset-[40%] opacity-[0.07]" />

      {/* حلقات مرآة / كرسي حلاقة */}
      <div className="services-bg-ring absolute top-[12%] left-[18%] size-48 sm:size-64 rounded-full border border-gold/20" />
      <div className="services-bg-ring absolute bottom-[15%] right-[10%] size-56 sm:size-80 rounded-full border border-gold/15" style={{ animationDelay: "3s" }} />
      <div className="services-bg-ring absolute top-[50%] right-[28%] size-32 rounded-full border border-gold/10" style={{ animationDelay: "1.5s" }} />

      {/* مقصات متحركة */}
      {floatingScissors.map((s, i) => (
        <div
          key={i}
          className="services-bg-scissors absolute text-gold/25"
          style={{
            top: s.top,
            right: s.right,
            left: s.left,
            width: s.size,
            height: s.size,
            ["--scissors-rotate" as string]: `${s.rotate}deg`,
            animationDelay: s.delay,
            animationDuration: s.duration,
          }}
        >
          <Scissors className="h-full w-full" strokeWidth={1.25} />
        </div>
      ))}

      {/* تدرّج لقراءة البطاقات */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-background/82 to-background/95" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,var(--background)_75%)] opacity-80" />
    </div>
  );
}
