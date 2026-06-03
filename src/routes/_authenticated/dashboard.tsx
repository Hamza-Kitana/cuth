import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useSyncExternalStore, useState } from "react";
import { logoutAdmin } from "@/lib/admin-auth";
import {
  getAdminSnapshot,
  getServerAdminSnapshot,
  subscribeSiteStore,
  updateBookingStatus,
  updateShopStatus,
  updateWorkingHours,
  type AdminSiteSnapshot,
} from "@/lib/site-store";
import type { Booking } from "@/types/site";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Card } from "@/components/ui/card";
import { toast } from "sonner";
import { Scissors, LogOut, Users, Calendar, Clock, Settings } from "lucide-react";
import type { BookingStatus } from "@/types/site";

const dayNames = ["الأحد", "الإثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"];

function useAdminData() {
  return useSyncExternalStore(subscribeSiteStore, getAdminSnapshot, getServerAdminSnapshot);
}

export const Route = createFileRoute("/_authenticated/dashboard")({
  ssr: false,
  component: Dashboard,
});

function Dashboard() {
  const nav = useNavigate();
  const data = useAdminData();

  const logout = () => {
    logoutAdmin();
    nav({ to: "/auth" });
  };

  const pending = data.bookings.filter((b) => b.status === "pending").length;
  const today = new Date().toISOString().slice(0, 10);
  const todayCount = data.bookings.filter((b) => b.booking_date === today).length;

  return (
    <div dir="rtl" className="min-h-screen bg-background">
      <header className="border-b border-border bg-card/50 backdrop-blur sticky top-0 z-30">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12 py-3 sm:py-4 flex items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2">
            <Scissors className="size-5 sm:size-6 text-gold shrink-0" />
            <span className="font-bold gradient-gold-text text-lg sm:text-xl truncate">لوحة التحكم</span>
          </div>
          <Button variant="outline" size="sm" onClick={logout}>
            <LogOut className="ml-1 size-4" /> خروج
          </Button>
        </div>
      </header>

      <main className="w-full px-4 sm:px-6 lg:px-8 xl:px-12 py-6 sm:py-8 space-y-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          <StatCard icon={Calendar} label="حجوزات قيد الانتظار" value={pending} />
          <StatCard icon={Clock} label="حجوزات اليوم" value={todayCount} />
          <StatCard icon={Users} label="الزبائن الحاليين" value={data.status.current_customers} />
          <StatCard icon={Settings} label="الحالة" value={data.status.is_busy ? "مشغول" : "متوفر"} />
        </div>

        <Tabs defaultValue="bookings">
          <TabsList className="w-full h-auto flex flex-wrap gap-1 p-1">
            <TabsTrigger value="bookings" className="flex-1 min-w-[5.5rem] text-xs sm:text-sm px-2 sm:px-3">
              الحجوزات
            </TabsTrigger>
            <TabsTrigger value="status" className="flex-1 min-w-[5.5rem] text-xs sm:text-sm px-2 sm:px-3">
              حالة المحل
            </TabsTrigger>
            <TabsTrigger value="hours" className="flex-1 min-w-[5.5rem] text-xs sm:text-sm px-2 sm:px-3">
              أوقات الدوام
            </TabsTrigger>
          </TabsList>

          <TabsContent value="bookings">
            <Card className="p-4">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="text-right text-muted-foreground border-b border-border">
                    <tr>
                      <th className="p-3">الزبون</th>
                      <th className="p-3">التلفون</th>
                      <th className="p-3">التاريخ</th>
                      <th className="p-3">الوقت</th>
                      <th className="p-3">الحالة</th>
                      <th className="p-3">إجراء</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.bookings.length === 0 && (
                      <tr>
                        <td colSpan={6} className="text-center p-8 text-muted-foreground">
                          لا حجوزات بعد — الحجوزات من الموقع تظهر هنا
                        </td>
                      </tr>
                    )}
                    {data.bookings.map((b) => (
                      <BookingRow key={b.id} booking={b} />
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="status">
            <ShopStatusEditor status={data.status} />
          </TabsContent>

          <TabsContent value="hours">
            <Card className="p-4 space-y-2">
              {data.hours.map((h) => (
                <HoursRow key={h.day_of_week} hours={h} />
              ))}
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}

function StatCard({ icon: Icon, label, value }: { icon: typeof Calendar; label: string; value: string | number }) {
  return (
    <Card className="p-5">
      <Icon className="size-6 text-gold mb-2" />
      <div className="text-sm text-muted-foreground">{label}</div>
      <div className="text-3xl font-black gradient-gold-text mt-1">{value}</div>
    </Card>
  );
}

const statusColors: Record<BookingStatus, string> = {
  pending: "bg-yellow-500/20 text-yellow-400",
  confirmed: "bg-blue-500/20 text-blue-400",
  done: "bg-emerald-500/20 text-emerald-400",
  cancelled: "bg-destructive/20 text-destructive",
};

function BookingRow({ booking: b }: { booking: Booking }) {
  const change = (status: BookingStatus) => {
    updateBookingStatus(b.id, status);
    toast.success("تم التحديث");
  };

  return (
    <tr className="border-b border-border/50">
      <td className="p-3 font-medium">{b.customer_name}</td>
      <td className="p-3">
        <a href={`tel:${b.customer_phone}`} className="hover:text-gold">
          {b.customer_phone}
        </a>
      </td>
      <td className="p-3">{b.booking_date}</td>
      <td className="p-3">{b.booking_time?.slice(0, 5)}</td>
      <td className="p-3">
        <span className={`px-2 py-1 rounded text-xs ${statusColors[b.status]}`}>{b.status}</span>
      </td>
      <td className="p-3">
        <div className="flex gap-1">
          {b.status === "pending" && (
            <Button size="sm" onClick={() => change("confirmed")}>
              تأكيد
            </Button>
          )}
          {b.status !== "done" && b.status !== "cancelled" && (
            <Button size="sm" variant="outline" onClick={() => change("done")}>
              إنهاء
            </Button>
          )}
          {b.status !== "cancelled" && (
            <Button size="sm" variant="ghost" onClick={() => change("cancelled")}>
              إلغاء
            </Button>
          )}
        </div>
      </td>
    </tr>
  );
}

function ShopStatusEditor({ status }: { status: AdminSiteSnapshot["status"] }) {
  const [c, setC] = useState(status.current_customers);
  const [busy, setBusy] = useState(status.is_busy);

  const save = () => {
    updateShopStatus({ current_customers: Number(c), is_busy: busy, next_free_at: null });
    toast.success("تم الحفظ");
  };

  return (
    <Card className="p-6 max-w-md space-y-4">
      <div>
        <label className="text-sm text-muted-foreground">عدد الزبائن الحاليين</label>
        <Input type="number" min={0} max={99} value={c} onChange={(e) => setC(Number(e.target.value))} />
      </div>
      <div className="flex items-center justify-between">
        <label className="text-sm">المحل مشغول</label>
        <Switch checked={busy} onCheckedChange={setBusy} />
      </div>
      <Button onClick={save} className="w-full bg-gold text-primary-foreground hover:bg-gold/90">
        حفظ
      </Button>
    </Card>
  );
}

function HoursRow({ hours: h }: { hours: AdminSiteSnapshot["hours"][number] }) {
  const [open, setOpen] = useState(h.is_open);
  const [openTime, setOpenTime] = useState(h.open_time.slice(0, 5));
  const [closeTime, setCloseTime] = useState(h.close_time.slice(0, 5));

  const save = () => {
    updateWorkingHours(h.day_of_week, { is_open: open, open_time: openTime, close_time: closeTime });
    toast.success("تم");
  };

  return (
    <div className="flex items-center gap-3 p-3 rounded-lg hover:bg-secondary/50">
      <div className="w-20 font-bold">{dayNames[h.day_of_week]}</div>
      <Switch checked={open} onCheckedChange={setOpen} />
      <Input type="time" value={openTime} onChange={(e) => setOpenTime(e.target.value)} className="w-32" disabled={!open} />
      <span className="text-muted-foreground">إلى</span>
      <Input type="time" value={closeTime} onChange={(e) => setCloseTime(e.target.value)} className="w-32" disabled={!open} />
      <Button size="sm" onClick={save} className="mr-auto">
        حفظ
      </Button>
    </div>
  );
}
