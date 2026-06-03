import type { ShopStatus, WorkingHours } from "@/types/site";

export const dayNames = ["الأحد", "الإثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"] as const;
export const dayNamesShort = ["أحد", "إثنين", "ثلاثاء", "أربعاء", "خميس", "جمعة", "سبت"] as const;

function minutesFromTime(time: string) {
  const [h, m] = time.split(":").map(Number);
  return h * 60 + (m || 0);
}

function formatTime(time: string) {
  return time.slice(0, 5);
}

export type ShopOpenInfo = {
  isOpen: boolean;
  today: WorkingHours | undefined;
  todayLabel: string;
  hoursLabel: string;
  closesInMinutes: number | null;
};

/** هل المحل مفتوح الآن حسب جدول اليوم والساعة */
export function getShopOpenInfo(hours: WorkingHours[]): ShopOpenInfo {
  const now = new Date();
  const dow = now.getDay();
  const today = hours.find((h) => h.day_of_week === dow);
  const nowMins = now.getHours() * 60 + now.getMinutes();

  if (!today || !today.is_open) {
    return {
      isOpen: false,
      today,
      todayLabel: dayNames[dow],
      hoursLabel: "مغلق اليوم",
      closesInMinutes: null,
    };
  }

  const openM = minutesFromTime(today.open_time);
  const closeM = minutesFromTime(today.close_time);
  const range = `${formatTime(today.open_time)} – ${formatTime(today.close_time)}`;

  if (nowMins < openM) {
    return {
      isOpen: false,
      today,
      todayLabel: dayNames[dow],
      hoursLabel: `يفتح ${formatTime(today.open_time)} · ${range}`,
      closesInMinutes: null,
    };
  }

  if (nowMins >= closeM) {
    return {
      isOpen: false,
      today,
      todayLabel: dayNames[dow],
      hoursLabel: `أغلق ${formatTime(today.close_time)} · ${range}`,
      closesInMinutes: null,
    };
  }

  return {
    isOpen: true,
    today,
    todayLabel: dayNames[dow],
    hoursLabel: range,
    closesInMinutes: closeM - nowMins,
  };
}

export function getWaitLabel(status: ShopStatus | null, busy: boolean) {
  if (status?.next_free_at) {
    return new Date(status.next_free_at).toLocaleTimeString("ar", { hour: "2-digit", minute: "2-digit" });
  }
  return busy ? "خلال ~30 دقيقة" : "فوراً";
}
