
-- Enum for user roles
CREATE TYPE public.app_role AS ENUM ('admin', 'user');

-- User roles table
CREATE TABLE public.user_roles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  role app_role NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE(user_id, role)
);
GRANT SELECT ON public.user_roles TO authenticated;
GRANT ALL ON public.user_roles TO service_role;
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;

CREATE OR REPLACE FUNCTION public.has_role(_user_id UUID, _role app_role)
RETURNS BOOLEAN
LANGUAGE SQL
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (SELECT 1 FROM public.user_roles WHERE user_id = _user_id AND role = _role)
$$;

CREATE POLICY "Users see own roles" ON public.user_roles FOR SELECT TO authenticated USING (auth.uid() = user_id);

-- Barbers
CREATE TABLE public.barbers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  specialty TEXT,
  bio TEXT,
  image_url TEXT,
  phone TEXT,
  whatsapp TEXT,
  display_order INT DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT ON public.barbers TO anon, authenticated;
GRANT ALL ON public.barbers TO service_role;
ALTER TABLE public.barbers ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone reads barbers" ON public.barbers FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Admins manage barbers" ON public.barbers FOR ALL TO authenticated USING (public.has_role(auth.uid(),'admin')) WITH CHECK (public.has_role(auth.uid(),'admin'));

-- Services (haircuts)
CREATE TABLE public.services (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  description TEXT,
  price NUMERIC(10,2) NOT NULL DEFAULT 0,
  duration_minutes INT NOT NULL DEFAULT 30,
  image_url TEXT,
  display_order INT DEFAULT 0
);
GRANT SELECT ON public.services TO anon, authenticated;
GRANT ALL ON public.services TO service_role;
ALTER TABLE public.services ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone reads services" ON public.services FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Admins manage services" ON public.services FOR ALL TO authenticated USING (public.has_role(auth.uid(),'admin')) WITH CHECK (public.has_role(auth.uid(),'admin'));

-- Working hours per day of week (0=Sunday..6=Saturday)
CREATE TABLE public.working_hours (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  day_of_week INT NOT NULL CHECK (day_of_week BETWEEN 0 AND 6) UNIQUE,
  is_open BOOLEAN NOT NULL DEFAULT true,
  open_time TIME NOT NULL DEFAULT '10:00',
  close_time TIME NOT NULL DEFAULT '22:00'
);
GRANT SELECT ON public.working_hours TO anon, authenticated;
GRANT ALL ON public.working_hours TO service_role;
ALTER TABLE public.working_hours ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone reads hours" ON public.working_hours FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Admins manage hours" ON public.working_hours FOR ALL TO authenticated USING (public.has_role(auth.uid(),'admin')) WITH CHECK (public.has_role(auth.uid(),'admin'));

-- Shop live status (current customers, busy flag)
CREATE TABLE public.shop_status (
  id INT PRIMARY KEY DEFAULT 1 CHECK (id = 1),
  current_customers INT NOT NULL DEFAULT 0,
  is_busy BOOLEAN NOT NULL DEFAULT false,
  next_free_at TIMESTAMPTZ,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT ON public.shop_status TO anon, authenticated;
GRANT ALL ON public.shop_status TO service_role;
ALTER TABLE public.shop_status ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone reads status" ON public.shop_status FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Admins update status" ON public.shop_status FOR ALL TO authenticated USING (public.has_role(auth.uid(),'admin')) WITH CHECK (public.has_role(auth.uid(),'admin'));

INSERT INTO public.shop_status (id, current_customers, is_busy) VALUES (1, 0, false);

-- Bookings
CREATE TABLE public.bookings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_name TEXT NOT NULL,
  customer_phone TEXT NOT NULL,
  barber_id UUID REFERENCES public.barbers(id) ON DELETE SET NULL,
  service_id UUID REFERENCES public.services(id) ON DELETE SET NULL,
  booking_date DATE NOT NULL,
  booking_time TIME NOT NULL,
  notes TEXT,
  status TEXT NOT NULL DEFAULT 'pending',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT ON public.bookings TO anon, authenticated;
GRANT ALL ON public.bookings TO service_role;
ALTER TABLE public.bookings ENABLE ROW LEVEL SECURITY;
-- Public can create bookings; only admins can read/update/delete
CREATE POLICY "Anyone creates booking" ON public.bookings FOR INSERT TO anon, authenticated WITH CHECK (true);
CREATE POLICY "Admins read bookings" ON public.bookings FOR SELECT TO authenticated USING (public.has_role(auth.uid(),'admin'));
CREATE POLICY "Admins update bookings" ON public.bookings FOR UPDATE TO authenticated USING (public.has_role(auth.uid(),'admin'));
CREATE POLICY "Admins delete bookings" ON public.bookings FOR DELETE TO authenticated USING (public.has_role(auth.uid(),'admin'));

-- Seed working hours (Sun-Sat)
INSERT INTO public.working_hours (day_of_week, is_open, open_time, close_time) VALUES
(0, true, '10:00','22:00'),
(1, true, '10:00','22:00'),
(2, true, '10:00','22:00'),
(3, true, '10:00','22:00'),
(4, true, '10:00','22:00'),
(5, false, '10:00','22:00'),
(6, true, '10:00','23:00');

-- Seed barbers
INSERT INTO public.barbers (name, specialty, bio, display_order) VALUES
('أحمد المصري','حلاقات كلاسيكية','خبرة 12 سنة بالحلاقة الكلاسيكية والذقن', 1),
('يوسف الحلاق','فيد و تصاميم','متخصص بأحدث الموديلات والفيد', 2),
('كريم بربر','أطفال و حلاقة عائلية','محبوب الأطفال، صبور ومحترف', 3);

-- Seed services
INSERT INTO public.services (name, description, price, duration_minutes, display_order) VALUES
('قصة شعر كلاسيكية','قص و تنسيق و غسيل', 15, 30, 1),
('فيد عصري','فيد متدرج بأحدث الموديلات', 20, 40, 2),
('حلاقة ذقن','تشذيب و تنسيق الذقن', 10, 20, 3),
('حلاقة شعر + ذقن','الباقة الكاملة', 25, 50, 4),
('قص أطفال','للأطفال تحت 12 سنة', 10, 25, 5);
