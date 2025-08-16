-- Sample Movies
INSERT INTO movies (title, description, duration_mins, language, release_date, rating) VALUES
('Inception', 'A thief who enters the dreams of others to steal secrets.', 148, 'English', '2010-07-16', 8.8),
('3 Idiots', 'Three friends navigate life at an Indian engineering college.', 170, 'Hindi', '2009-12-25', 8.4);

-- Sample Venues
INSERT INTO venues (name, location, total_seats) VALUES
('PVR Cinemas - Downtown', 'Downtown City Center', 100),
('INOX - City Mall', 'City Mall Complex', 150);

-- Sample Seat Types
-- The column "type_name" has been corrected to "type" to match the schema.
INSERT INTO seat_types (venue_id, type, price_modifier) VALUES
(1, 'Regular', 0.00),
(1, 'Premium', 50.00),
(2, 'Regular', 0.00),
(2, 'Premium', 75.00);

-- Sample Seats for Venue 1 (PVR Cinemas)
DO $$
DECLARE
    seat_num INT;
BEGIN
    FOR seat_num IN 1..100 LOOP
        INSERT INTO seats (venue_id, seat_number, seat_type_id)
        VALUES (
            1,
            CONCAT('A', seat_num),
            CASE WHEN seat_num <= 80 THEN 1 ELSE 2 END
        );
    END LOOP;
END $$;

-- Sample Seats for Venue 2 (INOX)
DO $$
DECLARE
    seat_num INT;
BEGIN
    FOR seat_num IN 1..150 LOOP
        INSERT INTO seats (venue_id, seat_number, seat_type_id)
        VALUES (
            2,
            CONCAT('B', seat_num),
            CASE WHEN seat_num <= 120 THEN 3 ELSE 4 END
        );
    END LOOP;
END $$;

-- Sample Shows
INSERT INTO shows (movie_id, venue_id, start_time, end_time, price) VALUES
(1, 1, '2025-08-15 18:00:00', '2025-08-15 20:30:00', 250.00),
(1, 2, '2025-08-15 21:00:00', '2025-08-15 23:30:00', 300.00),
(2, 1, '2025-08-16 15:00:00', '2025-08-16 17:50:00', 200.00);