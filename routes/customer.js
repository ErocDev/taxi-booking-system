const express = require("express");
const path = require("path");
const router = express.Router();
const pool = require("../db");

router.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "../views/customer.html"));
});

// Query for requested trips
router.get("/current-trip", async (req, res) => {
  const user_id = req.query["user-id"];

  try {
    const tripQuery = await pool.query(
      "SELECT * FROM TRIPS WHERE passenger_user_id = $1 AND trip_status = $2",
      [user_id, "requested"],
    );

    if (tripQuery.rowCount == 0) {
      return res.json({ found: false });
    }

    trip = tripQuery.rows[0];
    const driverQuery = await pool.query(
      `SELECT u.first_name, u.last_name, di.status 
      FROM driver_information di 
      JOIN users u ON di.user_id = u.user_id 
      WHERE di.user_id = $1`,
      [trip.driver_id],
    );
    driverInformation = driverQuery.rows[0];
    return res.json({ found: true, trip: trip, driver: driverInformation });
  } catch (error) {
    res.send(error);
  }
});

// Check in logic for check in button
router.post("/check-in", async (req, res) => {
  const { tripId } = req.body;
  try {
    await pool.query("UPDATE trips SET trip_status = $1 WHERE trip_id = $2", [
      "completed",
      tripId,
    ]);
    res.send("Succesfully Checked In! Thank you for using our services.");
  } catch (error) {
    res.send(error);
  }
});

// Creates a trip request in database
router.post("/request", async (req, res) => {
  const { customer_id } = req.body;
  try {
    const driverQuery = await pool.query(
      "SELECT user_id FROM driver_information WHERE status = 'available' LIMIT 1",
    );

    if (driverQuery.rowCount == 0) {
      return res.send("No drivers available at the moment!");
    }

    const driver_id = driverQuery.rows[0].user_id;
    await pool.query(
      "INSERT INTO TRIPS (passenger_user_id, driver_id, vehicle_id, pickup_location, destination, trip_status, fare) VALUES ($1, $2, '1', '61 CLAIM ST, CNR PLEIN ST CBD Johannesburg 2001', '24 Staib Street Johannesburg 2094', 'requested', 37)",
      [customer_id, driver_id],
    );

    res.send("Taxi requested successfully");
  } catch (error) {
    res.send("Error requesting taxi: " + error.message);
  }
});

module.exports = router;
