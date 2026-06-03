import type { SiteData } from "@/types/site";

/** بيانات ثابتة للواجهة — يمكن ربطها بـ API لاحقاً */
export const siteData: SiteData = {
  barbers: [
    {
      id: "b1",
      name: "أحمد المصري",
      specialty: "حلاقات كلاسيكية",
      bio: "خبرة 12 سنة بالحلاقة الكلاسيكية والذقن",
      image_url: null,
      phone: null,
      whatsapp: null,
      display_order: 1,
    },
    {
      id: "b2",
      name: "يوسف الحلاق",
      specialty: "فيد و تصاميم",
      bio: "متخصص بأحدث الموديلات والفيد",
      image_url: null,
      phone: null,
      whatsapp: null,
      display_order: 2,
    },
    {
      id: "b3",
      name: "كريم بربر",
      specialty: "أطفال و حلاقة عائلية",
      bio: "محبوب الأطفال، صبور ومحترف",
      image_url: null,
      phone: null,
      whatsapp: null,
      display_order: 3,
    },
  ],
  services: [
    { id: "s1", name: "قصة شعر كلاسيكية", description: "قص و تنسيق و غسيل", price: 15, duration_minutes: 30, image_url: null, display_order: 1 },
    { id: "s2", name: "فيد عصري", description: "فيد متدرج بأحدث الموديلات", price: 20, duration_minutes: 40, image_url: null, display_order: 2 },
    { id: "s3", name: "حلاقة ذقن", description: "تشذيب و تنسيق الذقن", price: 10, duration_minutes: 20, image_url: null, display_order: 3 },
    { id: "s4", name: "حلاقة شعر + ذقن", description: "الباقة الكاملة", price: 25, duration_minutes: 50, image_url: null, display_order: 4 },
    { id: "s5", name: "قص أطفال", description: "للأطفال تحت 12 سنة", price: 10, duration_minutes: 25, image_url: null, display_order: 5 },
  ],
  hours: [
    { id: "h0", day_of_week: 0, is_open: true, open_time: "10:00", close_time: "22:00" },
    { id: "h1", day_of_week: 1, is_open: true, open_time: "10:00", close_time: "22:00" },
    { id: "h2", day_of_week: 2, is_open: true, open_time: "10:00", close_time: "22:00" },
    { id: "h3", day_of_week: 3, is_open: true, open_time: "10:00", close_time: "22:00" },
    { id: "h4", day_of_week: 4, is_open: true, open_time: "10:00", close_time: "22:00" },
    { id: "h5", day_of_week: 5, is_open: false, open_time: "10:00", close_time: "22:00" },
    { id: "h6", day_of_week: 6, is_open: true, open_time: "10:00", close_time: "23:00" },
  ],
  status: {
    id: 1,
    current_customers: 2,
    is_busy: false,
    next_free_at: null,
  },
};
