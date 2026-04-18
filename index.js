const express = require("express");
const path = require("path");

const app = express();
const port = 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use(express.static(path.join(__dirname, "public")));

// Routers
app.use("/", require("./routes/index"));
app.use("/customer", require("./routes/customer"));
app.use("/driver", require("./routes/driver"));
app.use("/driver-login", require("./routes/driver_login"));
app.use("/customer-login", require("./routes/customer_login"));
app.use("/customer-signup", require("./routes/customer_signup"));
app.use("/driver-signup", require("./routes/driver_signup"));
app.use("/file-upload", require("./routes/file_upload"));

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});