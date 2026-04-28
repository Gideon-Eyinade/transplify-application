-- ================================================
-- Transplify Driver System Migration
-- Run this SQL in your Supabase SQL Editor
-- ================================================

-- 1. Add fare range columns to bookings table
ALTER TABLE bookings ADD COLUMN IF NOT EXISTS fare_min numeric;
ALTER TABLE bookings ADD COLUMN IF NOT EXISTS fare_max numeric;

-- 2. Create drivers table
CREATE TABLE IF NOT EXISTS drivers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name text NOT NULL,
  email text NOT NULL,
  phone text,
  service_types text[] NOT NULL DEFAULT '{}', -- e.g. {'Coaster Bus', 'Hiace Bus', 'Danfo Bus'}
  vehicle_plate text,
  vehicle_description text,
  is_active boolean DEFAULT true,
  is_verified boolean DEFAULT false,
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now(),
  UNIQUE(email),
  UNIQUE(user_id)
);

-- 3. Create driver_responses table
CREATE TABLE IF NOT EXISTS driver_responses (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_id uuid NOT NULL REFERENCES bookings(id) ON DELETE CASCADE,
  driver_id uuid NOT NULL REFERENCES drivers(id) ON DELETE CASCADE,
  status text NOT NULL DEFAULT 'pending', -- pending, accepted, declined, counter_offer
  proposed_price numeric, -- driver's counter-offer price (null if accepted at estimate)
  driver_note text, -- optional message from driver
  responded_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now(),
  UNIQUE(booking_id, driver_id) -- one response per driver per booking
);

-- 4. Add driver assignment columns to bookings table
ALTER TABLE bookings ADD COLUMN IF NOT EXISTS assigned_driver_id uuid REFERENCES drivers(id);
ALTER TABLE bookings ADD COLUMN IF NOT EXISTS agreed_price numeric;
ALTER TABLE bookings ADD COLUMN IF NOT EXISTS payment_status text DEFAULT 'unpaid'; -- unpaid, pending_confirmation, paid

-- 5. Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_drivers_service_types ON drivers USING gin(service_types);
CREATE INDEX IF NOT EXISTS idx_drivers_user_id ON drivers(user_id);
CREATE INDEX IF NOT EXISTS idx_driver_responses_booking_id ON driver_responses(booking_id);
CREATE INDEX IF NOT EXISTS idx_driver_responses_driver_id ON driver_responses(driver_id);
CREATE INDEX IF NOT EXISTS idx_bookings_assigned_driver ON bookings(assigned_driver_id);
CREATE INDEX IF NOT EXISTS idx_bookings_status ON bookings(status);

-- 6. Enable RLS (optional - currently using service role key server-side)
-- ALTER TABLE drivers ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE driver_responses ENABLE ROW LEVEL SECURITY;

-- 7. Paystack payment + trip code columns
ALTER TABLE bookings ADD COLUMN IF NOT EXISTS payment_reference text;
ALTER TABLE bookings ADD COLUMN IF NOT EXISTS trip_code text;
ALTER TABLE bookings ADD COLUMN IF NOT EXISTS customer_counter_price numeric;
