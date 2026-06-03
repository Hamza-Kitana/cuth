import { Link } from "@tanstack/react-router";
import { Clock, ExternalLink, Play } from "lucide-react";
import { galleryCutImage, type GalleryCut } from "@/data/gallery-cuts";
import { youtubeWatchUrl } from "@/data/videos";
import { cn } from "@/lib/utils";

type GalleryCutCardProps = {
  cut: GalleryCut;
  variant?: "compact" | "preview" | "featured";
  className?: string;
};

export function GalleryCutCard({ cut, variant = "compact", className }: GalleryCutCardProps) {
  const image = galleryCutImage(cut);

  if (variant === "preview") {
    return (
      <Link
        to="/gallery"
        hash={cut.slug}
        className={cn(
          "group relative flex h-full flex-col overflow-hidden rounded-xl border border-border/80 bg-card/50",
          "transition hover:border-gold/50 hover:shadow-lg hover:shadow-gold/10",
          className,
        )}
      >
        <div className="relative aspect-[5/4] w-full overflow-hidden shrink-0">
          <img
            src={image}
            alt={cut.title}
            className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/45 to-transparent" />
          {cut.videoId && (
            <span className="absolute top-2.5 left-2.5 flex size-8 items-center justify-center rounded-full border border-gold/40 bg-background/80 text-gold">
              <Play className="size-4 fill-current mr-[-1px]" />
            </span>
          )}
          <div className="absolute inset-x-0 bottom-0 p-3">
            <span className="text-[10px] font-medium text-gold">{cut.tag}</span>
            <h3 className="text-sm font-bold leading-snug text-foreground mt-0.5 line-clamp-2">{cut.title}</h3>
          </div>
        </div>
        <div className="flex flex-1 flex-col p-3 pt-2.5">
          <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2">{cut.description}</p>
          <div className="mt-2 flex items-center justify-between gap-2 border-t border-border/60 pt-2">
            <span className="inline-flex items-center gap-1 text-[10px] text-muted-foreground">
              <Clock className="size-3 text-gold/80" />
              {cut.duration}
            </span>
            <span className="text-[10px] font-medium text-gold group-hover:underline">التفاصيل ←</span>
          </div>
        </div>
      </Link>
    );
  }

  if (variant === "compact") {
    return (
      <Link
        to="/gallery"
        hash={cut.slug}
        className={cn(
          "group relative block shrink-0 snap-start overflow-hidden rounded-xl border border-border/80",
          "w-[9.5rem] sm:w-[11rem] aspect-[3/4] transition hover:border-gold/50 hover:shadow-lg hover:shadow-gold/10",
          className,
        )}
      >
        <img src={image} alt={cut.title} className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105" loading="lazy" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/55 to-transparent" />
        {cut.videoId && (
          <span className="absolute top-2.5 left-2.5 flex size-7 items-center justify-center rounded-full bg-background/75 text-gold border border-gold/40">
            <Play className="size-3.5 fill-current mr-[-1px]" />
          </span>
        )}
        <div className="absolute inset-x-0 bottom-0 p-2.5 sm:p-3">
          <span className="text-[10px] text-gold/90 tracking-wide">{cut.tag}</span>
          <h3 className="text-xs sm:text-sm font-bold leading-snug text-foreground line-clamp-2">{cut.title}</h3>
        </div>
      </Link>
    );
  }

  return (
    <article
      id={cut.slug}
      className={cn(
        "scroll-mt-24 overflow-hidden rounded-2xl border border-border/80 bg-card/50 transition hover:border-gold/35",
        className,
      )}
    >
      <div className="relative aspect-[16/10] sm:aspect-[2/1] overflow-hidden">
        <img src={image} alt={cut.title} className="h-full w-full object-cover" loading="lazy" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-background/10" />
        <span className="absolute top-4 right-4 rounded-full border border-gold/40 bg-background/80 px-3 py-1 text-xs font-medium text-gold backdrop-blur-sm">
          {cut.tag}
        </span>
        {cut.videoId && (
          <span className="absolute top-4 left-4 flex items-center gap-1 rounded-full bg-background/80 px-2.5 py-1 text-xs text-foreground/90 backdrop-blur-sm">
            <Play className="size-3.5 text-gold fill-current" />
            فيديو متاح
          </span>
        )}
        <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
          <h3 className="text-2xl sm:text-3xl font-bold text-foreground">{cut.title}</h3>
        </div>
      </div>

      <div className="space-y-5 p-5 sm:p-8">
        <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">{cut.description}</p>

        <div className="flex flex-wrap items-center gap-3 text-sm">
          <span className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-background/60 px-3 py-1.5 text-muted-foreground">
            <Clock className="size-4 text-gold" />
            {cut.duration}
          </span>
        </div>

        <ul className="grid gap-2 sm:grid-cols-2">
          {cut.highlights.map((h) => (
            <li key={h} className="flex items-start gap-2 text-sm text-foreground/85">
              <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-gold" />
              {h}
            </li>
          ))}
        </ul>

        {cut.videoId && (
          <>
            <FeaturedVideo id={cut.videoId} title={cut.title} />
            <a
              href={youtubeWatchUrl(cut.videoId)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-gold hover:text-gold/80 transition"
            >
              <ExternalLink className="size-4" />
              شاهد الفيديو كامل على يوتيوب
            </a>
          </>
        )}
      </div>
    </article>
  );
}

function FeaturedVideo({ id, title }: { id: string; title: string }) {
  const params = new URLSearchParams({
    autoplay: "0",
    mute: "0",
    modestbranding: "1",
    playsinline: "1",
    rel: "0",
  });
  const src = `https://www.youtube-nocookie.com/embed/${id}?${params}`;

  return (
    <div className="relative aspect-video overflow-hidden rounded-xl border border-border">
      <iframe
        title={title}
        src={src}
        className="absolute inset-0 h-full w-full"
        allow="accelerometer; autoplay; encrypted-media; picture-in-picture"
        referrerPolicy="strict-origin-when-cross-origin"
        loading="lazy"
      />
    </div>
  );
}
