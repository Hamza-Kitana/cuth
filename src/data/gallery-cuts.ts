import { youtubeThumbnail } from "@/data/videos";

export type GalleryCut = {
  slug: string;
  title: string;
  description: string;
  tag: string;
  duration: string;
  highlights: string[];
  videoId?: string;
  imageUrl?: string;
};

export function galleryCutImage(cut: GalleryCut) {
  if (cut.imageUrl) return cut.imageUrl;
  if (cut.videoId) return youtubeThumbnail(cut.videoId, "hq");
  return "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?w=800&auto=format&fit=crop&q=70";
}

export const galleryCuts: GalleryCut[] = [
  {
    slug: "full-transformation",
    title: "تحويل مظهر كامل",
    description: "قصة شعر، حلاقة ذقن، وتصفيف نهائي — تحويل متكامل من الجلسة الأولى.",
    tag: "تحويل كامل",
    duration: "~45 دقيقة",
    highlights: ["استشارة سريعة قبل البدء", "قصة حسب شكل الوجه", "تصفيف بالشمع أو الجل"],
    videoId: "b_qlX8TxEM8",
  },
  {
    slug: "fade-beard",
    title: "فيد ميد وتشذيب",
    description: "خطوط حادة، تدرج نظيف، وتشذيب دقيق للحاجب والذقن.",
    tag: "فيد ميد",
    duration: "~35 دقيقة",
    highlights: ["تدرج ناعم بدون خطوط", "تحديد حواف اللحية", "لمسة نهائية بالموس"],
    videoId: "_jZIeBRURuc",
  },
  {
    slug: "kids-cut",
    title: "قصة أطفال",
    description: "أجواء مريحة للصغار مع قصة سريعة ونتيجة مرتبة.",
    tag: "أطفال",
    duration: "~25 دقيقة",
    highlights: ["صبر واهتمام بالطفل", "قصة عملية وسريعة", "تنظيف الرقبة بلطف"],
    videoId: "e3G0NaYiSjE",
  },
  {
    slug: "classic-scissor",
    title: "قصة كلاسيكية بالمقص",
    description: "أسلوب تقليدي بإتقان — طول متوازن وخطوط نظيفة.",
    tag: "كلاسيكي",
    duration: "~40 دقيقة",
    highlights: ["قص يدوي بالمقص", "تصفيف جانبي مرتب", "مناسب للدوام والمناسبات"],
    imageUrl:
      "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=800&auto=format&fit=crop&q=70",
  },
  {
    slug: "hot-towel",
    title: "حلاقة ذقن بالمنشفة الساخنة",
    description: "تجربة استرخاء مع حلاقة تقليدية وترطيب بعد الحلاقة.",
    tag: "عناية",
    duration: "~30 دقيقة",
    highlights: ["منشفة ساخنة قبل الحلاقة", "جل أو كريم مرطب", "مساج خفيف للرقبة"],
    imageUrl:
      "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=800&auto=format&fit=crop&q=70",
  },
  {
    slug: "styling-finish",
    title: "تصفيف وتلميع نهائي",
    description: "لمسة أخيرة بالفرشاة والمنتجات لثبات المظهر طوال اليوم.",
    tag: "تصفيف",
    duration: "~15 دقيقة",
    highlights: ["بخاخ أو بودرة حسب النوع", "تعليمات عناية منزلية", "مظهر جاهز للخروج"],
    imageUrl:
      "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?w=800&auto=format&fit=crop&q=70",
  },
];
