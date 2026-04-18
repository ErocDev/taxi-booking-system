const express = require("express");
const path = require("path");
const router = express.Router();
const pool = require("../db");

router.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "../views/driver_login.html"));
});

router.post("/", async (req, res) => {
const username = req.body.username;
const password = req.body.password;

//Queries database and logs user in
try{
  const result = await pool.query("SELECT * FROM users WHERE username = $1 AND password = $2 and account_type = $3", [username, password, "driver"]);

  if (result.rowCount > 0){
    const user = result.rows[0];
    res.redirect("/driver?user-id=" + user.user_id);
  }
  else{
    res.status(401).send("<h2>Invalid Username Or Password<h2>");
  }
}catch (error){
  console.log("Login Error:" + error)
  }
});

module.exports = router;