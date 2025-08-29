-- create screens table
CREATE TABLE screens (
    id SERIAL PRIMARY KEY,
    venue_id INT NOT NULL,
    name VARCHAR(50) NOT NULL,
    total_seats INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (venue_id) REFERENCES venues(id) ON DELETE CASCADE
);

-- update shows table
ALTER TABLE shows DROP CONSTRAINT shows_venue_id_fkey;
ALTER TABLE shows ADD COLUMN screen_id INT NOT NULL;
ALTER TABLE shows ADD FOREIGN KEY (screen_id) REFERENCES screens(id) ON DELETE CASCADE;
ALTER TABLE shows DROP COLUMN venue_id;

-- update seats table
ALTER TABLE seats DROP CONSTRAINT seats_venue_id_fkey;
ALTER TABLE seats ADD COLUMN screen_id INT NOT NULL;
ALTER TABLE seats ADD FOREIGN KEY (screen_id) REFERENCES screens(id) ON DELETE CASCADE;
ALTER TABLE seats DROP COLUMN venue_id;

-- update users (add role)
ALTER TABLE users ADD COLUMN role VARCHAR(20) DEFAULT 'USER' CHECK (role IN ('USER','VENUE_OWNER','ADMIN'));

-- payment status enum
CREATE TYPE payment_status AS ENUM ('SUCCESS', 'FAILED', 'PENDING');
-- payments table
CREATE TABLE payments (
    id SERIAL PRIMARY KEY,
    booking_id INT NOT NULL,
    user_id INT NOT NULL,
    amount DECIMAL(10, 2) NOT NULL,
    provider VARCHAR(50) NOT NULL,
    transaction_id VARCHAR(100) UNIQUE NOT NULL,
    status payment_status DEFAULT 'PENDING',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (booking_id) REFERENCES bookings(id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);
