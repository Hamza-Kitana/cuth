
DROP POLICY IF EXISTS "Anyone creates booking" ON public.bookings;
CREATE POLICY "Anyone creates booking" ON public.bookings FOR INSERT TO anon, authenticated
WITH CHECK (
  length(customer_name) BETWEEN 2 AND 100
  AND length(customer_phone) BETWEEN 6 AND 20
  AND booking_date >= CURRENT_DATE
  AND status = 'pending'
);
