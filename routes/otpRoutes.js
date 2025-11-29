const express = require("express");
const router = express.Router();
const otpGenerator = require("otp-generator");
const jwt = require("jsonwebtoken");
const Otp = require("../models/otpModel");

// SEND OTP
router.post("/send", async (req, res) => {
  const { phone } = req.body;

  const otp = otpGenerator.generate(4, {
    digits: true,
    alphabets: false,
    upperCaseAlphabets: false,
    lowerCaseAlphabets: false,
    specialChars: false,
  });

  await Otp.create({ phone, otp });

  console.log("OTP:", otp);

  res.json({
    success: true,
    message: "OTP sent successfully",
    otp,  // testing only
  });
});


// VERIFY OTP
router.post("/verify", async (req, res) => {
  const { phone, otp } = req.body;

  const findOtp = await Otp.findOne({ phone, otp });

  if (!findOtp) {
    return res.status(400).json({ success: false, message: "Invalid OTP" });
  }

  // 🔥 JWT Token Create
  const token = jwt.sign(
    { phone },                   // payload
    process.env.JWT_SECRET,      // secret key
    { expiresIn: "1d" }          // token expires in 1 day
  );

  // OTP delete (optional)
  await Otp.deleteOne({ phone });

  res.json({
    success: true,
    message: "OTP Verified Successfully",
    token,  // token send to frontend
  });
});

module.exports = router;
