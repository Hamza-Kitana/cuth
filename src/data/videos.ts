/** معرّفات فيديوهات يوتيوب عامة ومتاحة للتضمين */

/** خلفية Hero — B-roll صالون حلاقة رجالي (مش صالون نسائي) */
export const HERO_VIDEO_ID = "dUD8LcYEmbg";

export const galleryVideos = [
  {
    id: "b_qlX8TxEM8",
    title: "تحويل مظهر كامل",
    description: "قصة، حلاقة ذقن، وتصفيف نهائي — شوف كيف نطلع المظهر من أول جلسة.",
  },
  {
    id: "_jZIeBRURuc",
    title: "فيد ميد وتشذيب",
    description: "خطوط حادة وتنظيف تدريجي للحاجب والذقن بلمسة دقيقة.",
  },
  {
    id: "e3G0NaYiSjE",
    title: "قصة أطفال",
    description: "أجواء مريحة للصغار مع قصة سريعة ونتيجة مرتبة.",
  },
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

/** تضمين معرض الصور — تشغيل تلقائي صامت */
export function galleryEmbedUrl(id: string) {
  const params = new URLSearchParams({
    autoplay: "1",
    mute: "1",
    loop: "1",
    controls: "0",
    modestbranding: "1",
    playsinline: "1",
    rel: "0",
    iv_load_policy: "3",
    playlist: id,
    disablekb: "1",
    fs: "0",
  });
  return `https://www.youtube-nocookie.com/embed/${id}?${params}`;
}
