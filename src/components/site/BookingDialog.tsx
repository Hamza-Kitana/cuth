import { useMemo, useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { addBooking } from "@/lib/site-store";
import type { Barber, Service, WorkingHours } from "@/types/site";
import { formatPrice } from "@/lib/currency";
import { CheckCircle2, Calendar } from "lucide-react";

export function BookingDialog({
  open, onOpenChange, services, barbers, hours,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  services: Service[];
  barbers: Barber[];
  hours: WorkingHours[];
}) {
  const [date, setDate] = useState(() => new Date(Date.now() + 86400000).toISOString().slice(0, 10));
  const [time, setTime] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [barberId, setBarberId] = useState<string>("");
  const [serviceId, setServiceId] = useState<string>("");
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  const slots = useMemo(() => {
    const d = new Date(date + "T00:00:00");
    const dow = d.getDay();
    const h = hours.find((x) => x.day_of_week === dow);
    if (!h || !h.is_open) return [];
    const [oh, om] = h.open_time.split(":").map(Number);
    const [ch, cm] = h.close_time.split(":").map(Number);
    const arr: string[] = [];
    let t = oh * 60 + om;
    const end = ch * 60 + cm;
    while (t + 30 <= end) {
      arr.push(`${String(Math.floor(t / 60)).padStart(2, "0")}:${String(t % 60).padStart(2, "0")}`);
      t += 30;
    }
    return arr;
  }, [date, hours]);

  const reset = () => {
    setDone(false); setName(""); setPhone(""); setBarberId(""); setServiceId(""); setNotes(""); setTime("");
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!time) { toast.error("اختر وقت متوفر"); return; }
    if (name.trim().length < 2) { toast.error("ادخل اسمك"); return; }
    if (phone.replace(/\D/g, "").length < 6) { toast.error("ادخل رقم تلفون صحيح"); return; }
    setLoading(true);
    try {
      addBooking({
        customer_name: name.trim(),
        customer_phone: phone.trim(),
        barber_id: barberId || null,
        service_id: serviceId || null,
        booking_date: date,
        booking_time: time,
        notes: notes.trim() || null,
      });
      setDone(true);
      toast.success("تم الحجز بنجاح!");
    } catch {
      toast.error("تعذر الحجز");
    } finally { setLoading(false); }
  };

  return (
    <Dialog open={open} onOpenChange={(v) => { onOpenChange(v); if (!v) setTimeout(reset, 300); }}>
      <DialogContent
        dir="rtl"
        className="w-[calc(100%-1.25rem)] max-w-2xl max-h-[min(90dvh,720px)] overflow-y-auto bg-card border-gold/30 p-4 sm:p-6"
      >
        {done ? (
          <div className="py-12 text-center">
            <CheckCircle2 className="size-16 text-emerald-500 mx-auto mb-4" />
            <h3 className="text-2xl font-bold">تم الحجز بنجاح</h3>
            <p className="mt-2 text-muted-foreground">رح نتواصل معك على رقمك لتأكيد الموعد.</p>
            <Button className="mt-6 bg-gold text-primary-foreground hover:bg-gold/90" onClick={() => { onOpenChange(false); setTimeout(reset, 300); }}>
              تمام
            </Button>
          </div>
        ) : (
          <>
            <DialogHeader>
              <DialogTitle className="text-xl sm:text-2xl flex items-center gap-2 pr-8">
                <Calendar className="size-6 text-gold" /> احجز موعدك
              </DialogTitle>
              <DialogDescription>اختر التاريخ، الوقت، والخدمة المناسبة لك</DialogDescription>
            </DialogHeader>

            <form onSubmit={submit} className="space-y-4 mt-2">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <Label>التاريخ</Label>
                  <Input type="date" min={new Date().toISOString().slice(0,10)} value={date} onChange={(e) => { setDate(e.target.value); setTime(""); }} />
                </div>
                <div>
                  <Label>الوقت</Label>
                  <Select value={time} onValueChange={setTime}>
                    <SelectTrigger><SelectValue placeholder={slots.length ? "اختر وقت" : "مغلق هاد اليوم"} /></SelectTrigger>
                    <SelectContent>
                      {slots.map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <Label>الخدمة</Label>
                  <Select value={serviceId} onValueChange={setServiceId}>
                    <SelectTrigger><SelectValue placeholder="اختر خدمة" /></SelectTrigger>
                    <SelectContent>
                      {services.map((s) => <SelectItem key={s.id} value={s.id}>{s.name} — {formatPrice(s.price)}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>الحلاق (اختياري)</Label>
                  <Select value={barberId} onValueChange={setBarberId}>
                    <SelectTrigger><SelectValue placeholder="أي حلاق" /></SelectTrigger>
                    <SelectContent>
                      {barbers.map((b) => <SelectItem key={b.id} value={b.id}>{b.name}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <Label>الاسم</Label>
                  <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="اسمك الكامل" maxLength={100} />
                </div>
                <div>
                  <Label>رقم التلفون</Label>
                  <Input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="05x xxx xxxx" maxLength={20} />
                </div>
              </div>

              <div>
                <Label>ملاحظات (اختياري)</Label>
                <Textarea value={notes} onChange={(e) => setNotes(e.target.value)} maxLength={500} placeholder="أي شي حابب تخبرنا فيه" />
              </div>

              <Button type="submit" disabled={loading} className="w-full bg-gold text-primary-foreground hover:bg-gold/90 font-bold h-12">
                {loading ? "...جاري الحجز" : "تأكيد الحجز"}
              </Button>
            </form>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
