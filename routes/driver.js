const express = require("express");
const path = require("path");
const router = express.Router();
const pool = require("../db");

router.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "../views/driver.html"));
});

// Queries for any trips and returns it to main.js
router.get("/new-trip", async (req, res) => {
  const driverId = await req.query["user-id"];
  try {
    const result = await pool.query(
      "SELECT * FROM trips WHERE driver_id = $1 AND trip_status = $2",
      [driverId, "requested"],
    );
    const passengerInfo = await pool.query(
      "SELECT * FROM users WHERE user_id = $1",
      [result.rows[0].passenger_user_id],
    );

    if (result.rowCount > 0) {
      return res.json({
        found: true,
        trip: result.rows[0],
        passengerInfo: passengerInfo.rows[0],
      });
    } else {
      return res.json({ found: false });
    }
  } catch (error) {
    res.json({ error: "Error checking for requests" });
  }
});

// Shift Button Logic
router.post("/shift", async (req, res) => {
  const user_id = req.body.userId;
  const status = req.body.status;
  try {
    await pool.query(
      "UPDATE driver_information SET status = $1 WHERE user_id = $2",
      [status, user_id],
    );

    return res.send("Status changed to " + status);
  } catch (error) {
    console.log(error);
  }
});

module.exports = router;
