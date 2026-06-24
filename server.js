const express = require("express");
const mongoose = require("mongoose");

const app = express();

// Middleware (only JSON, NO CORS)
app.use(express.json());

// Routes
const courierRoutes = require("./routes/courierroutes");
app.use("/api/couriers", courierRoutes);

// MongoDB Connection
mongoose
  .connect("mongodb://127.0.0.1:27017/courierDB")
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log("DB Error:", err));

// Server
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});