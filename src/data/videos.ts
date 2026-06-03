/** معرّفات فيديوهات يوتيوب عامة ومتاحة للتضمين */

/** فيديو قصير مناسب كخلفية (حلاقة / تحويل مظهر) */
export const HERO_VIDEO_ID = "b_qlX8TxEM8";

export const galleryVideos = [
  { id: "b_qlX8TxEM8", title: "تحويل مظهر كامل" },
  { id: "_jZIeBRURuc", title: "فيد ميد — خطوة بخطوة" },
  { id: "e3G0NaYiSjE", title: "قصة أطفال احترافية" },
] as const;

export function youtubeThumbnail(id: string, size: "hq" | "mq" = "hq") {
  const file = size === "hq" ? "hqdefault" : "mqdefault";
  return `https://i.ytimg.com/vi/${id}/${file}.jpg`;
}

export function youtubeWatchUrl(id: string) {
  return `https://www.youtube.com/watch?v=${id}`;
}

export function youtubeEmbedUrl(id: string, autoplay = false) {
  const params = new URLSearchParams({
    rel: "0",
    modestbranding: "1",
    playsinline: "1",
    ...(autoplay ? { autoplay: "1", mute: "1" } : {}),
  });
  return `https://www.youtube-nocookie.com/embed/${id}?${params}`;
}
