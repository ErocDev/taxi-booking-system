CREATE TABLE users (
    user_id     SERIAL PRIMARY KEY,
    username    VARCHAR(100) NOT NULL UNIQUE,
    password    VARCHAR(255) NOT NULL,
    first_name  VARCHAR(100),
    last_name   VARCHAR(100),
    account_type VARCHAR(20) NOT NULL CHECK (account_type IN ('passenger', 'driver'))
);

CREATE TABLE driver_information (
    user_id     INT PRIMARY KEY REFERENCES users(user_id),
    status      VARCHAR(20) DEFAULT 'unavailable' CHECK (status IN ('available', 'unavailable'))
);


CREATE TABLE trips (
    trip_id             SERIAL PRIMARY KEY,
    passenger_user_id   INT REFERENCES users(user_id),
    driver_id           INT REFERENCES driver_information(user_id),
    vehicle_id          VARCHAR(50),
    pickup_location     VARCHAR(255),
    destination         VARCHAR(255),
    trip_status         VARCHAR(20) CHECK (trip_status IN ('requested', 'completed')),
    fare                NUMERIC(10, 2)
);

-- Dummy customers
INSERT INTO users (username, password, first_name, last_name, account_type) VALUES
('john_doe', 'password123', 'John', 'Doe', 'passenger'),
('jane_smith', 'password123', 'Jane', 'Smith', 'passenger'),
('mike_jones', 'password123', 'Mike', 'Jones', 'passenger');

-- Dummy drivers
INSERT INTO users (username, password, first_name, last_name, account_type) VALUES
('driver_eric', 'password123', 'Eric', 'Taylor', 'driver'),
('driver_bob', 'password123', 'Bob', 'Williams', 'driver');

--Driver Information
INSERT INTO driver_information (user_id, status) VALUES
(4, 'unavailable'),
(5, 'unavailable');