import { ExternalLink, Play } from "lucide-react";
import { Reveal } from "./Reveal";
import { YoutubeThumbnail } from "./YoutubeThumbnail";
import { galleryVideos, youtubeWatchUrl } from "@/data/videos";

export function Gallery() {
  return (
    <section dir="rtl" className="py-28">
      <div className="container mx-auto px-6">
        <Reveal>
          <div className="text-center mb-12">
            <span className="text-gold tracking-[0.3em] text-xs">معرض</span>
            <h2 className="mt-3 text-4xl md:text-5xl font-bold">
              لحظات من <span className="gradient-gold-text">صالوننا</span>
            </h2>
          </div>
        </Reveal>
        <div className="grid md:grid-cols-3 gap-5">
          {galleryVideos.map((v, i) => (
            <Reveal key={v.id} delay={i * 0.1}>
              <a
                href={youtubeWatchUrl(v.id)}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative block aspect-video overflow-hidden rounded-2xl border border-border transition hover:border-gold/60"
                aria-label={`مشاهدة ${v.title} على يوتيوب`}
              >
                <YoutubeThumbnail
                  videoId={v.id}
                  alt={v.title}
                  fallbackIndex={i}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <span className="absolute inset-0 bg-background/40 transition group-hover:bg-background/25" />
                <span className="absolute inset-0 flex flex-col items-center justify-center gap-2">
                  <span className="flex size-16 items-center justify-center rounded-full border-2 border-gold/80 bg-background/70 text-gold shadow-lg transition group-hover:scale-110 group-hover:bg-gold group-hover:text-primary-foreground">
                    <Play className="size-7 fill-current mr-[-2px]" />
                  </span>
                  <span className="rounded-full bg-background/80 px-3 py-1 text-xs text-foreground/90">
                    {v.title}
                  </span>
                  <span className="flex items-center gap-1 rounded-full bg-background/80 px-3 py-1 text-xs text-foreground/80 opacity-0 transition group-hover:opacity-100">
                    <ExternalLink className="size-3" />
                    يوتيوب
                  </span>
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
