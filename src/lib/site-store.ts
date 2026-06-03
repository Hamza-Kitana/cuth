import { siteData } from "@/data/site";
import type { Booking, BookingStatus, ShopStatus, SiteData, WorkingHours } from "@/types/site";

const BOOKINGS_KEY = "salon-bookings";
const STATUS_KEY = "salon-shop-status";
const HOURS_KEY = "salon-working-hours";
const CHANGE_EVENT = "salon-store-change";

export type PublicSiteSnapshot = Pick<SiteData, "barbers" | "services" | "hours" | "status">;
export type AdminSiteSnapshot = PublicSiteSnapshot & { bookings: Booking[] };

const serverPublicSnapshot: PublicSiteSnapshot = {
  barbers: siteData.barbers,
  services: siteData.services,
  hours: siteData.hours,
  status: siteData.status,
};

const serverAdminSnapshot: AdminSiteSnapshot = {
  ...serverPublicSnapshot,
  bookings: [],
};

let publicSnapshot: PublicSiteSnapshot = serverPublicSnapshot;
let adminSnapshot: AdminSiteSnapshot = serverAdminSnapshot;

function readJson<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function rebuildSnapshots() {
  if (typeof window === "undefined") return;

  const hours = readJson(HOURS_KEY, siteData.hours);
  const status = readJson(STATUS_KEY, siteData.status);
  const bookings = readJson<Booking[]>(BOOKINGS_KEY, []);

  publicSnapshot = {
    barbers: siteData.barbers,
    services: siteData.services,
    hours,
    status,
  };
  adminSnapshot = {
    ...publicSnapshot,
    bookings,
  };
}

function emitChange() {
  rebuildSnapshots();
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(CHANGE_EVENT));
  }
}

function writeJson<T>(key: string, value: T) {
  if (typeof window === "undefined") return;
  localStorage.setItem(key, JSON.stringify(value));
  emitChange();
}

export function subscribeSiteStore(listener: () => void) {
  if (typeof window === "undefined") return () => {};
  rebuildSnapshots();
  const handler = () => listener();
  window.addEventListener(CHANGE_EVENT, handler);
  window.addEventListener("storage", handler);
  return () => {
    window.removeEventListener(CHANGE_EVENT, handler);
    window.removeEventListener("storage", handler);
  };
}

export function getPublicSiteSnapshot(): PublicSiteSnapshot {
  return publicSnapshot;
}

export function getServerPublicSiteSnapshot(): PublicSiteSnapshot {
  return serverPublicSnapshot;
}

export function getAdminSnapshot(): AdminSiteSnapshot {
  return adminSnapshot;
}

export function getServerAdminSnapshot(): AdminSiteSnapshot {
  return serverAdminSnapshot;
}

export function getBookings(): Booking[] {
  return adminSnapshot.bookings;
}

export function addBooking(data: Omit<Booking, "id" | "status" | "created_at">) {
  const bookings = readJson<Booking[]>(BOOKINGS_KEY, []);
  const row: Booking = {
    ...data,
    id: crypto.randomUUID(),
    status: "pending",
    created_at: new Date().toISOString(),
  };
  writeJson(BOOKINGS_KEY, [row, ...bookings]);
  return row;
}

export function updateBookingStatus(id: string, status: BookingStatus) {
  const bookings = readJson<Booking[]>(BOOKINGS_KEY, []).map((b) =>
    b.id === id ? { ...b, status } : b,
  );
  writeJson(BOOKINGS_KEY, bookings);
}

export function getShopStatus(): ShopStatus {
  return publicSnapshot.status;
}

export function updateShopStatus(status: Partial<ShopStatus>) {
  writeJson(STATUS_KEY, { ...getShopStatus(), ...status });
}

export function getWorkingHours(): WorkingHours[] {
  return publicSnapshot.hours;
}

export function updateWorkingHours(day_of_week: number, patch: Partial<WorkingHours>) {
  const hours = readJson(HOURS_KEY, siteData.hours).map((h) =>
    h.day_of_week === day_of_week ? { ...h, ...patch } : h,
  );
  writeJson(HOURS_KEY, hours);
}
