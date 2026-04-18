# T.S.E — Taxi Service Express

A full-stack taxi booking web application built as part of a university synoptic project. Inspired by Uber, the app allows drivers to make themselves available for trips and customers to request and complete rides in real time.



https://github.com/user-attachments/assets/20e67945-4762-45eb-be4d-1a1e9da290c0



## Features

- **Customer flow:** register, log in, request a taxi, view assigned driver, and check in on arrival
- **Driver flow:** log in, toggle shift availability, receive incoming trip requests in real time
- **Live polling:** both dashboards poll the server every second to reflect live trip and driver status
- **PostgreSQL backend:** persistent trip, user, and driver data via a Node.js/Express API

## Tech Stack

- **Frontend:** HTML, CSS, Vanilla JavaScript
- **Backend:** Node.js, Express.js
- **Database:** PostgreSQL
- **Other:** dotenv for environment config

## Getting Started

### Prerequisites

- Node.js
- PostgreSQL

### Installation

1. Clone the repo:
```bash
git clone https://github.com/ErocDev/taxi-booking-system.git
cd taxi-booking-system
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the root:
```
DB_USER=your_postgres_user
DB_HOST=localhost
DB_NAME=synoptic_project
DB_PASSWORD=your_password
DB_PORT=5432
```

4. Set up the database — run the following SQL in psql or pgAdmin:
```sql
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
```

5. Start the server:
```bash
node index.js
```

6. Visit `http://localhost:3000`

## Project Structure

```
taxi-booking/
├── public/
│   ├── css/
│   ├── images/
│   └── js/
│       └── main.js
├── routes/
│   ├── customer.js
│   ├── customer_login.js
│   ├── customer_signup.js
│   ├── driver.js
│   ├── driver_login.js
│   └── driver_signup.js
├── views/
├── db.js
└── index.js
```

## Known Limitations

- Driver signup page is not fully implemented
- Pickup and destination locations are hardcoded — no live location input
- Passwords are stored in plain text — no hashing implemented
- No session management — user ID is passed via query params
- Closing the page on the driver side does not set them to "Unavailable"
