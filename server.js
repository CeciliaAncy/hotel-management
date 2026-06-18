const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const db = require("./db");

app.get("/", (req, res) => {
  res.send("Hotel API Running");
});

app.get("/rooms", (req, res) => {

  const sql = "SELECT * FROM rooms";

  db.query(sql, (err, result) => {

    if (err) {
      return res.status(500).json(err);
    }

    res.json(result);

  });

});

const bookingRoutes =
require("./routes/bookings");

app.use(
  "/api/bookings",
  bookingRoutes
);

app.listen(5000, () => {

  console.log(
    "Server running on port 5000"
  );

});