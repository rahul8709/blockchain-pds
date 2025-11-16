const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const app = express();
app.use(express.json());

// allow frontend
app.use(
  cors({
    origin: "http://localhost:3000",
    methods: ["GET", "POST"],
  })
);

// test route
app.get("/test", (req, res) => {
  res.send("Backend working!");
});

// connect mongo
mongoose
  .connect("mongodb://127.0.0.1:27017/pds")
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

/* ------------------ ADMIN ROUTES ------------------ */

// Register beneficiary
app.post("/admin/registerBeneficiary", (req, res) => {
  console.log("Beneficiary registered:", req.body);

  res.json({
    success: true,
    message: "Beneficiary registered successfully!",
  });
});

// Register shop
app.post("/admin/registerShop", (req, res) => {
  console.log("Shop registered:", req.body);

  res.json({
    success: true,
    message: "Shop registered successfully!",
  });
});

/* ------------------ SHOP ROUTES ------------------ */

// Simulated blockchain distribution route
app.post("/shop/distribute", (req, res) => {
  console.log("Distribution request:", req.body);

  res.json({
    txHash: "0x123456789abcdef", // dummy transaction id
    message: "Distribution recorded",
  });
});

/* ------------------ PUBLIC ROUTES ------------------ */

// Example count
app.get("/public/distributions/count", (req, res) => {
  res.json({ count: 5 });
});

// Example distribution object
app.get("/public/distribution/:id", (req, res) => {
  res.json({
    id: req.params.id,
    shop: "0xSHOP",
    beneficiary: "0xBENEFICIARY",
    item: "Rice",
    quantity: 10,
    timestamp: new Date().toISOString(),
  });
});

/* ------------------------------------------------- */

app.listen(4000, () => {
  console.log("Backend running on http://localhost:4000");
});

