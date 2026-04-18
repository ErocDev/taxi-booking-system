const express = require("express");
const path = require("path");
const router = express.Router();
const pool = require("../db");
const { error } = require("console");

router.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "../views/customer_signup.html"));
});

router.post("/", async (req, res) => {
  const username = req.body.username;
  const password = req.body.password;
  const confirmPassword = req.body.confirmPassword;
  const firstName = req.body.fName;
  const lastName = req.body.lName;

  // Handle driver login
  try{
    if (password != confirmPassword){
      throw new Error("Passwords do not match!");
    }
    await pool.query("INSERT INTO users (username, password, first_name, last_name, account_type) VALUES ($1, $2, $3, $4, $5)", [username, password, firstName, lastName, "passenger"]);
    res.redirect("/customer-login?success=true");

  } catch (error){
    res.send(error.message);
  }

});

module.exports = router;