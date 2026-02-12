const express = require("express");
const router = express.Router();

const userAuthController = require("../controller/user.auth.controller");

router.post("/isexist", userAuthController.isUserExist);
router.post("/send-otp", userAuthController.sendOTP);
router.post("/verify-otp", userAuthController.verifyOTP);
router.post("/signin", userAuthController.signIn); // 👈 New route for login

module.exports = router;
