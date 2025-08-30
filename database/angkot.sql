-- TERATUR Transportation Management System Database Schema
-- Created for comprehensive fleet management and real-time tracking

-- Enable necessary extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "postgis";

-- User roles enum
CREATE TYPE user_role AS ENUM ('admin', 'operator', 'driver', 'passenger');

-- Vehicle status enum  
CREATE TYPE vehicle_status AS ENUM ('active', 'idle', 'maintenance', 'off_route', 'emergency');

-- Trip status enum
CREATE TYPE trip_status AS ENUM ('planned', 'active', 'completed', 'cancelled', 'delayed');

-- Violation types enum
CREATE TYPE violation_type AS ENUM ('off_route', 'speeding', 'unauthorized_stop', 'missed_stop', 'late_departure');

-- Notification types enum
CREATE TYPE notification_type AS ENUM ('info', 'warning', 'error', 'emergency', 'system');

-- Users table
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email VARCHAR(255) UNIQUE NOT NULL,
    phone VARCHAR(20),
    password_hash VARCHAR(255) NOT NULL,
    full_name VARCHAR(255) NOT NULL,
    role user_role NOT NULL,
    is_active BOOLEAN DEFAULT true,
    profile_image_url VARCHAR(500),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    last_login TIMESTAMP WITH TIME ZONE
);

-- Driver profiles table
CREATE TABLE driver_profiles (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    license_number VARCHAR(50) NOT NULL UNIQUE,
    license_type VARCHAR(20),
    license_expiry DATE,
    emergency_contact_name VARCHAR(255),
    emergency_contact_phone VARCHAR(20),
    address TEXT,
    date_of_birth DATE,
    hire_date DATE,
    is_verified BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Vehicle types table
CREATE TABLE vehicle_types (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(100) NOT NULL,
    capacity INTEGER NOT NULL,
    fuel_type VARCHAR(50),
    description TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Vehicles table
CREATE TABLE vehicles (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    license_plate VARCHAR(20) UNIQUE NOT NULL,
    vehicle_type_id UUID REFERENCES vehicle_types(id),
    brand VARCHAR(100),
    model VARCHAR(100),
    year INTEGER,
    color VARCHAR(50),
    capacity INTEGER NOT NULL,
    status vehicle_status DEFAULT 'idle',
    last_maintenance DATE,
    next_maintenance DATE,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Routes table
CREATE TABLE routes (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(255) NOT NULL,
    code VARCHAR(20) UNIQUE NOT NULL,
    description TEXT,
    start_point VARCHAR(255) NOT NULL,
    end_point VARCHAR(255) NOT NULL,
    distance_km DECIMAL(8,2),
    estimated_duration_minutes INTEGER,
    route_polyline TEXT, -- GeoJSON or encoded polyline
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Route stops table
CREATE TABLE route_stops (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    route_id UUID REFERENCES routes(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    latitude DECIMAL(10, 8) NOT NULL,
    longitude DECIMAL(11, 8) NOT NULL,
    stop_order INTEGER NOT NULL,
    is_mandatory BOOLEAN DEFAULT true,
    estimated_arrival_time INTEGER, -- minutes from start
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Vehicle assignments table
CREATE TABLE vehicle_assignments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    vehicle_id UUID REFERENCES vehicles(id),
    driver_id UUID REFERENCES users(id),
    route_id UUID REFERENCES routes(id),
    assigned_date DATE NOT NULL,
    shift_start TIME,
    shift_end TIME,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Trips table
CREATE TABLE trips (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    vehicle_id UUID REFERENCES vehicles(id),
    driver_id UUID REFERENCES users(id),
    route_id UUID REFERENCES routes(id),
    planned_start_time TIMESTAMP WITH TIME ZONE,
    actual_start_time TIMESTAMP WITH TIME ZONE,
    planned_end_time TIMESTAMP WITH TIME ZONE,
    actual_end_time TIMESTAMP WITH TIME ZONE,
    status trip_status DEFAULT 'planned',
    passenger_count INTEGER DEFAULT 0,
    distance_traveled DECIMAL(8,2),
    fuel_consumed DECIMAL(8,2),
    notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Real-time tracking table
CREATE TABLE vehicle_tracking (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    vehicle_id UUID REFERENCES vehicles(id),
    trip_id UUID REFERENCES trips(id),
    latitude DECIMAL(10, 8) NOT NULL,
    longitude DECIMAL(11, 8) NOT NULL,
    speed DECIMAL(5,2), -- km/h
    heading DECIMAL(5,2), -- degrees
    accuracy DECIMAL(8,2), -- meters
    battery_level INTEGER, -- percentage
    is_engine_on BOOLEAN,
    recorded_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Geofences table
CREATE TABLE geofences (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(255) NOT NULL,
    center_latitude DECIMAL(10, 8) NOT NULL,
    center_longitude DECIMAL(11, 8) NOT NULL,
    radius_meters INTEGER NOT NULL,
    route_id UUID REFERENCES routes(id),
    stop_id UUID REFERENCES route_stops(id),
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Violations table
CREATE TABLE violations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    trip_id UUID REFERENCES trips(id),
    vehicle_id UUID REFERENCES vehicles(id),
    driver_id UUID REFERENCES users(id),
    type violation_type NOT NULL,
    severity INTEGER CHECK (severity BETWEEN 1 AND 5),
    description TEXT,
    latitude DECIMAL(10, 8),
    longitude DECIMAL(11, 8),
    detected_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    resolved_at TIMESTAMP WITH TIME ZONE,
    resolved_by UUID REFERENCES users(id),
    resolution_notes TEXT
);

-- Notifications table
CREATE TABLE notifications (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id),
    title VARCHAR(255) NOT NULL,
    message TEXT NOT NULL,
    type notification_type DEFAULT 'info',
    is_read BOOLEAN DEFAULT false,
    action_url VARCHAR(500),
    expires_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Chat messages table
CREATE TABLE chat_messages (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    sender_id UUID REFERENCES users(id),
    receiver_id UUID REFERENCES users(id),
    message TEXT NOT NULL,
    message_type VARCHAR(20) DEFAULT 'text', -- text, image, voice, emergency
    is_read BOOLEAN DEFAULT false,
    trip_id UUID REFERENCES trips(id), -- optional, for trip-related messages
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Emergency alerts table
CREATE TABLE emergency_alerts (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    driver_id UUID REFERENCES users(id),
    vehicle_id UUID REFERENCES vehicles(id),
    trip_id UUID REFERENCES trips(id),
    alert_type VARCHAR(50) NOT NULL,
    description TEXT,
    latitude DECIMAL(10, 8),
    longitude DECIMAL(11, 8),
    is_active BOOLEAN DEFAULT true,
    responded_by UUID REFERENCES users(id),
    responded_at TIMESTAMP WITH TIME ZONE,
    resolution_notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- System settings table
CREATE TABLE system_settings (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    key VARCHAR(255) UNIQUE NOT NULL,
    value TEXT,
    description TEXT,
    updated_by UUID REFERENCES users(id),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Audit logs table
CREATE TABLE audit_logs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id),
    action VARCHAR(255) NOT NULL,
    table_name VARCHAR(100),
    record_id UUID,
    old_values JSONB,
    new_values JSONB,
    ip_address INET,
    user_agent TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_role ON users(role);
CREATE INDEX idx_vehicles_license_plate ON vehicles(license_plate);
CREATE INDEX idx_vehicles_status ON vehicles(status);
CREATE INDEX idx_vehicle_tracking_vehicle_id_time ON vehicle_tracking(vehicle_id, recorded_at DESC);
CREATE INDEX idx_vehicle_tracking_location ON vehicle_tracking(latitude, longitude);
CREATE INDEX idx_trips_vehicle_id ON trips(vehicle_id);
CREATE INDEX idx_trips_driver_id ON trips(driver_id);
CREATE INDEX idx_trips_status ON trips(status);
CREATE INDEX idx_violations_vehicle_id ON violations(vehicle_id);
CREATE INDEX idx_violations_detected_at ON violations(detected_at DESC);
CREATE INDEX idx_notifications_user_id ON notifications(user_id);
CREATE INDEX idx_notifications_created_at ON notifications(created_at DESC);
CREATE INDEX idx_chat_messages_participants ON chat_messages(sender_id, receiver_id);
CREATE INDEX idx_emergency_alerts_active ON emergency_alerts(is_active, created_at DESC);

-- Create spatial index for location-based queries
CREATE INDEX idx_vehicle_tracking_geom ON vehicle_tracking USING GIST(ST_Point(longitude, latitude));
CREATE INDEX idx_route_stops_geom ON route_stops USING GIST(ST_Point(longitude, latitude));

-- Insert default vehicle types
INSERT INTO vehicle_types (name, capacity, fuel_type, description) VALUES
('Angkot Minibus', 12, 'Bensin', 'Angkutan kota standar dengan kapasitas 12 penumpang'),
('Elf Mikrobus', 15, 'Solar', 'Mikrobus Isuzu Elf untuk rute jarak menengah'),
('Bus Sedang', 25, 'Solar', 'Bus sedang untuk rute utama'),
('Shuttle', 8, 'Bensin', 'Kendaraan shuttle untuk rute khusus');

-- Insert default system settings
INSERT INTO system_settings (key, value, description) VALUES
('tracking_interval_seconds', '30', 'Interval pengiriman data GPS dalam detik'),
('max_speed_kmh', '60', 'Batas kecepatan maksimum dalam km/jam'),
('off_route_distance_meters', '100', 'Jarak maksimum dari rute sebelum dianggap off-route'),
('idle_timeout_minutes', '30', 'Waktu idle maksimum sebelum peringatan'),
('emergency_response_timeout_minutes', '5', 'Waktu maksimum respon emergency alert'),
('notification_retention_days', '30', 'Lama penyimpanan notifikasi dalam hari'),
('tracking_data_retention_days', '90', 'Lama penyimpanan data tracking dalam hari');

-- Create a function to update the updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create triggers for updated_at columns
CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON users 
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_driver_profiles_updated_at BEFORE UPDATE ON driver_profiles 
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_vehicles_updated_at BEFORE UPDATE ON vehicles 
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_routes_updated_at BEFORE UPDATE ON routes 
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_vehicle_assignments_updated_at BEFORE UPDATE ON vehicle_assignments 
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_trips_updated_at BEFORE UPDATE ON trips 
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Function to get vehicles within radius of a point
CREATE OR REPLACE FUNCTION get_vehicles_near_point(
    target_lat DECIMAL(10,8), 
    target_lng DECIMAL(11,8), 
    radius_meters INTEGER
)
RETURNS TABLE (
    vehicle_id UUID,
    license_plate VARCHAR(20),
    distance_meters DECIMAL(10,2),
    last_position TIMESTAMP WITH TIME ZONE
) AS $$
BEGIN
    RETURN QUERY
    SELECT DISTINCT ON (vt.vehicle_id)
        vt.vehicle_id,
        v.license_plate,
        ST_Distance(
            ST_Point(target_lng, target_lat)::geography,
            ST_Point(vt.longitude, vt.latitude)::geography
        )::DECIMAL(10,2) as distance_meters,
        vt.recorded_at as last_position
    FROM vehicle_tracking vt
    JOIN vehicles v ON v.id = vt.vehicle_id
    WHERE ST_DWithin(
        ST_Point(target_lng, target_lat)::geography,
        ST_Point(vt.longitude, vt.latitude)::geography,
        radius_meters
    )
    ORDER BY vt.vehicle_id, vt.recorded_at DESC;
END;
$$ LANGUAGE plpgsql;

-- Function to calculate route adherence
CREATE OR REPLACE FUNCTION calculate_route_adherence(trip_uuid UUID)
RETURNS DECIMAL(5,2) AS $$
DECLARE
    total_points INTEGER;
    on_route_points INTEGER;
    adherence_percentage DECIMAL(5,2);
BEGIN
    -- Count total tracking points for the trip
    SELECT COUNT(*) INTO total_points
    FROM vehicle_tracking 
    WHERE trip_id = trip_uuid;
    
    -- Count points that are within acceptable distance from route
    -- This is a simplified calculation - in real implementation, 
    -- you'd need to check distance from route polyline
    SELECT COUNT(*) INTO on_route_points
    FROM vehicle_tracking vt
    JOIN trips t ON t.id = vt.trip_id
    JOIN routes r ON r.id = t.route_id
    WHERE vt.trip_id = trip_uuid;
    
    -- Calculate adherence percentage
    IF total_points > 0 THEN
        adherence_percentage := (on_route_points::DECIMAL / total_points::DECIMAL) * 100;
    ELSE
        adherence_percentage := 0;
    END IF;
    
    RETURN adherence_percentage;
END;
$$ LANGUAGE plpgsql;

-- Comments for documentation
COMMENT ON TABLE users IS 'Main users table for all system users (admin, operator, driver, passenger)';
COMMENT ON TABLE driver_profiles IS 'Extended profile information for drivers including license details';
COMMENT ON TABLE vehicles IS 'Vehicle registry with technical specifications and status';
COMMENT ON TABLE routes IS 'Predefined routes with start/end points and polyline data';
COMMENT ON TABLE route_stops IS 'Individual stops along each route with GPS coordinates';
COMMENT ON TABLE vehicle_assignments IS 'Current assignments of drivers to vehicles and routes';
COMMENT ON TABLE trips IS 'Individual trip records with planned vs actual times';
COMMENT ON TABLE vehicle_tracking IS 'Real-time GPS tracking data from vehicles';
COMMENT ON TABLE violations IS 'Route violations and infractions tracking';
COMMENT ON TABLE notifications IS 'System notifications for users';
COMMENT ON TABLE emergency_alerts IS 'Emergency situations and panic button activations';
COMMENT ON TABLE audit_logs IS 'System audit trail for security and compliance';
