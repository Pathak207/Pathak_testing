require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

// ROUTES
const otpRoutes = require("./routes/otpRoutes");
app.use("/api/otp", otpRoutes);

// DATABASE CONNECT
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI); 
    console.log("MongoDB Connected");
  } catch (error) {
    console.error("❌ MongoDB Connection Error:", error.message);
    process.exit(1); 
  }
};

// call function

const serverRun = async () => {
  await connectDB();

  app.listen(process.env.PORT || 4000, () =>
  console.log(`Server running on port ${process.env.PORT || 4000}`)
)
}
// SERVER RUN
serverRun();



