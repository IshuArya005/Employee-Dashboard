const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.static("public"));

require("./config/db");

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use("/auth", require("./routes/auth"));
app.use("/emp", require("./routes/employee"));

app.listen(3000, () => console.log("Server running on port 3000"));