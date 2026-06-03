export type Barber = {
  id: string;
  name: string;
  specialty: string | null;
  bio: string | null;
  image_url: string | null;
  phone: string | null;
  whatsapp: string | null;
  display_order: number;
};

export type Service = {
  id: string;
  name: string;
  description: string | null;
  price: number;
  duration_minutes: number;
  image_url: string | null;
  display_order: number;
};

export type WorkingHours = {
  id: string;
  day_of_week: number;
  is_open: boolean;
  open_time: string;
  close_time: string;
};

export type ShopStatus = {
  id: number;
  current_customers: number;
  is_busy: boolean;
  next_free_at: string | null;
};

export type BookingStatus = "pending" | "confirmed" | "done" | "cancelled";

export type Booking = {
  id: string;
  customer_name: string;
  customer_phone: string;
  barber_id: string | null;
  service_id: string | null;
  booking_date: string;
  booking_time: string;
  notes: string | null;
  status: BookingStatus;
  created_at: string;
};

export type SiteData = {
  barbers: Barber[];
  services: Service[];
  hours: WorkingHours[];
  status: ShopStatus;
};
