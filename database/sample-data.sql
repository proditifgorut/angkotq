-- Sample data for TERATUR system
-- Run this after creating the main schema

-- Insert admin user
INSERT INTO users (email, phone, password_hash, full_name, role) VALUES
('admin@teratur.com', '+6281234567890', '$2b$10$example_hash_here', 'Administrator TERATUR', 'admin');

-- Insert operators
INSERT INTO users (email, phone, password_hash, full_name, role) VALUES
('operator1@teratur.com', '+6281234567891', '$2b$10$example_hash_here', 'Operator Utama', 'operator'),
('operator2@teratur.com', '+6281234567892', '$2b$10$example_hash_here', 'Operator Shift Malam', 'operator');

-- Insert drivers
INSERT INTO users (email, phone, password_hash, full_name, role) VALUES
('driver1@teratur.com', '+6281234567893', '$2b$10$example_hash_here', 'Budi Santoso', 'driver'),
('driver2@teratur.com', '+6281234567894', '$2b$10$example_hash_here', 'Ahmad Rahman', 'driver'),
('driver3@teratur.com', '+6281234567895', '$2b$10$example_hash_here', 'Siti Nurhaliza', 'driver'),
('driver4@teratur.com', '+6281234567896', '$2b$10$example_hash_here', 'Joko Widodo', 'driver'),
('driver5@teratur.com', '+6281234567897', '$2b$10$example_hash_here', 'Rina Susanti', 'driver');

-- Insert driver profiles
INSERT INTO driver_profiles (user_id, license_number, license_type, license_expiry, emergency_contact_name, emergency_contact_phone, address, date_of_birth, hire_date, is_verified)
SELECT 
    u.id,
    'SIM' || LPAD((ROW_NUMBER() OVER())::text, 6, '0'),
    'B I',
    CURRENT_DATE + INTERVAL '2 years',
    'Emergency Contact ' || u.full_name,
    '+628' || (1234567800 + ROW_NUMBER() OVER()),
    'Jl. Contoh No. ' || (ROW_NUMBER() OVER()) || ', Surabaya',
    CURRENT_DATE - INTERVAL '30 years',
    CURRENT_DATE - INTERVAL '6 months',
    true
FROM users u WHERE u.role = 'driver';

-- Insert sample vehicles
INSERT INTO vehicles (license_plate, vehicle_type_id, brand, model, year, color, capacity, status)
SELECT 
    'B ' || LPAD((1000 + ROW_NUMBER() OVER())::text, 4, '0') || ' ' || 
    (ARRAY['ABC', 'DEF', 'GHI', 'JKL', 'MNO'])[CEIL(RANDOM() * 5)],
    vt.id,
    (ARRAY['Toyota', 'Isuzu', 'Suzuki', 'Daihatsu'])[CEIL(RANDOM() * 4)],
    (ARRAY['Hiace', 'Elf', 'APV', 'Gran Max'])[CEIL(RANDOM() * 4)],
    2015 + FLOOR(RANDOM() * 8),
    (ARRAY['Putih', 'Biru', 'Hijau', 'Kuning'])[CEIL(RANDOM() * 4)],
    vt.capacity,
    (ARRAY['active', 'idle', 'maintenance'])[CEIL(RANDOM() * 3)]::vehicle_status
FROM vehicle_types vt, generate_series(1, 25);

-- Insert sample routes
INSERT INTO routes (name, code, description, start_point, end_point, distance_km, estimated_duration_minutes, is_active) VALUES
('Terminal Purabaya - Terminal Bungurasih', 'RT01', 'Rute utama menghubungkan terminal utara dan selatan', 'Terminal Purabaya', 'Terminal Bungurasih', 25.5, 75, true),
('Stasiun Gubeng - Juanda Airport', 'RT02', 'Rute bandara dari stasiun utama', 'Stasiun Gubeng', 'Bandara Juanda', 18.2, 45, true),
('Tunjungan Plaza - ITC Surabaya', 'RT03', 'Rute pusat perbelanjaan', 'Tunjungan Plaza', 'ITC Surabaya', 8.5, 25, true),
('Universitas Airlangga - UNESA', 'RT04', 'Rute kampus', 'Universitas Airlangga', 'UNESA Lidah Wetan', 12.3, 35, true),
('Pasar Besar - Royal Plaza', 'RT05', 'Rute pasar dan mall', 'Pasar Besar', 'Royal Plaza', 6.8, 20, true);

-- Insert route stops
INSERT INTO route_stops (route_id, name, latitude, longitude, stop_order, is_mandatory, estimated_arrival_time)
SELECT 
    r.id,
    'Halte ' || (s.stop_num),
    -7.250000 + (RANDOM() - 0.5) * 0.1, -- Surabaya latitude range
    112.750000 + (RANDOM() - 0.5) * 0.1, -- Surabaya longitude range
    s.stop_num,
    true,
    s.stop_num * 10
FROM routes r
CROSS JOIN generate_series(1, 5) AS s(stop_num);

-- Insert vehicle assignments
INSERT INTO vehicle_assignments (vehicle_id, driver_id, route_id, assigned_date, shift_start, shift_end, is_active)
SELECT 
    v.id,
    d.id,
    r.id,
    CURRENT_DATE,
    '06:00:00'::time + (INTERVAL '8 hours' * FLOOR(RANDOM() * 2)),
    '14:00:00'::time + (INTERVAL '8 hours' * FLOOR(RANDOM() * 2)),
    true
FROM vehicles v
JOIN (SELECT id, ROW_NUMBER() OVER() as rn FROM users WHERE role = 'driver') d ON d.rn <= 25
JOIN (SELECT id, ROW_NUMBER() OVER() as rn FROM routes) r ON r.rn = ((d.rn - 1) % 5) + 1
WHERE v.status = 'active'
LIMIT 20;

-- Insert sample trips
INSERT INTO trips (vehicle_id, driver_id, route_id, planned_start_time, actual_start_time, planned_end_time, status, passenger_count, distance_traveled)
SELECT 
    va.vehicle_id,
    va.driver_id,
    va.route_id,
    CURRENT_TIMESTAMP - INTERVAL '2 hours' + (INTERVAL '30 minutes' * generate_series),
    CURRENT_TIMESTAMP - INTERVAL '2 hours' + (INTERVAL '30 minutes' * generate_series) + INTERVAL '5 minutes',
    CURRENT_TIMESTAMP - INTERVAL '2 hours' + (INTERVAL '30 minutes' * generate_series) + INTERVAL '1 hour',
    (ARRAY['completed', 'active', 'planned'])[CEIL(RANDOM() * 3)]::trip_status,
    FLOOR(RANDOM() * 20) + 1,
    RANDOM() * 30 + 5
FROM vehicle_assignments va
CROSS JOIN generate_series(1, 10)
WHERE va.is_active = true
LIMIT 50;

-- Insert sample tracking data
INSERT INTO vehicle_tracking (vehicle_id, trip_id, latitude, longitude, speed, heading, accuracy, battery_level, is_engine_on, recorded_at)
SELECT 
    t.vehicle_id,
    t.id,
    -7.250000 + (RANDOM() - 0.5) * 0.1,
    112.750000 + (RANDOM() - 0.5) * 0.1,
    RANDOM() * 60,
    RANDOM() * 360,
    RANDOM() * 10 + 5,
    FLOOR(RANDOM() * 100) + 1,
    true,
    t.actual_start_time + (INTERVAL '1 minute' * generate_series)
FROM trips t
CROSS JOIN generate_series(1, 60)
WHERE t.status = 'active'
LIMIT 1000;

-- Insert sample violations
INSERT INTO violations (trip_id, vehicle_id, driver_id, type, severity, description, latitude, longitude, detected_at)
SELECT 
    t.id,
    t.vehicle_id,
    t.driver_id,
    (ARRAY['off_route', 'speeding', 'unauthorized_stop', 'missed_stop'])[CEIL(RANDOM() * 4)]::violation_type,
    FLOOR(RANDOM() * 5) + 1,
    'Pelanggaran terdeteksi oleh sistem monitoring',
    -7.250000 + (RANDOM() - 0.5) * 0.1,
    112.750000 + (RANDOM() - 0.5) * 0.1,
    t.actual_start_time + (INTERVAL '30 minutes' * RANDOM())
FROM trips t
WHERE RANDOM() < 0.1
LIMIT 20;

-- Insert sample notifications
INSERT INTO notifications (user_id, title, message, type, is_read, created_at)
SELECT 
    u.id,
    (ARRAY['Pelanggaran Rute', 'Kendaraan Idle', 'Maintenance Reminder', 'Shift Reminder'])[CEIL(RANDOM() * 4)],
    'Notifikasi sistem untuk informasi penting terkait operasional.',
    (ARRAY['warning', 'info', 'error'])[CEIL(RANDOM() * 3)]::notification_type,
    RANDOM() < 0.3,
    CURRENT_TIMESTAMP - (INTERVAL '1 hour' * RANDOM() * 24)
FROM users u
CROSS JOIN generate_series(1, 3)
WHERE u.role IN ('driver', 'operator')
LIMIT 100;

-- Insert geofences for route stops
INSERT INTO geofences (name, center_latitude, center_longitude, radius_meters, route_id, stop_id, is_active)
SELECT 
    'Geofence ' || rs.name,
    rs.latitude,
    rs.longitude,
    100, -- 100 meter radius
    rs.route_id,
    rs.id,
    true
FROM route_stops rs;

-- Insert sample emergency alerts
INSERT INTO emergency_alerts (driver_id, vehicle_id, alert_type, description, latitude, longitude, is_active, created_at)
SELECT 
    va.driver_id,
    va.vehicle_id,
    (ARRAY['panic_button', 'accident', 'breakdown', 'medical'])[CEIL(RANDOM() * 4)],
    'Emergency alert dari driver',
    -7.250000 + (RANDOM() - 0.5) * 0.1,
    112.750000 + (RANDOM() - 0.5) * 0.1,
    RANDOM() < 0.2,
    CURRENT_TIMESTAMP - (INTERVAL '1 hour' * RANDOM() * 72)
FROM vehicle_assignments va
WHERE RANDOM() < 0.05
LIMIT 5;
