import { Scissors } from "lucide-react";

const floatingScissors = [
  { top: "8%", right: "6%", size: 40, rotate: -18, delay: "0s", duration: "22s" },
  { top: "22%", left: "5%", size: 28, rotate: 24, delay: "2s", duration: "18s" },
  { top: "48%", right: "4%", size: 48, rotate: -8, delay: "4s", duration: "26s" },
  { top: "62%", left: "10%", size: 32, rotate: 32, delay: "1s", duration: "20s" },
  { top: "78%", right: "12%", size: 30, rotate: -28, delay: "3s", duration: "24s" },
] as const;

export function ServicesBackground() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="services-bg-stripes absolute -inset-[30%] opacity-[0.06]" />

      <div className="services-bg-ring absolute top-[10%] left-[20%] size-32 sm:size-40 rounded-full border border-gold/15" />
      <div className="services-bg-ring absolute bottom-[12%] right-[8%] size-36 sm:size-48 rounded-full border border-gold/12" style={{ animationDelay: "3s" }} />

      {floatingScissors.map((s, i) => (
        <div
          key={i}
          className="services-bg-scissors absolute text-gold/20"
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

      <div className="absolute inset-0 bg-gradient-to-b from-background/55 via-background/88 to-background/96" />
    </div>
  );
}
