const userAuthService = require("../services/user.auth.service.js");

// User Exist

const isUserExist = async (req, res) => {
  const { email } = req.body;

  try {
    user = await userAuthService.isUserExist(email);

    if (user) {
      return res.status(200).json({ message: "User Exists", isexist: true });
    }

    return res
      .status(200)
      .json({ message: "User does not exist", isexist: false });
  } catch (error) {
    // Handle any unexpected errors
    console.error(`Error checking User existence: ${error.message}`);
    return res.status(500).json({ error: "Internal Server Error" });
  }
};

const sendOTP = async (req, res) => {
  const { email } = req.body;
  try {
    await userAuthService.sendOTP(email);
    res.status(200).json({ message: "OTP sent successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error sending OTP" });
  }
};

const verifyOTP = async (req, res) => {
  const { email, otp, userdata } = req.body;
  try {
    // Call the verifyOTP service function and get the JWT
    const token = await userAuthService.verifyOTP(email, otp, userdata);

    // Respond with the generated JWT
    res.status(200).json({ jwt: token });
  } catch (error) {
    // Handle errors and send response
    res.status(400).json({ message: error.message });
  }
};

const signIn = async (req, res) => {
  const { email } = req.body;
  try {
    const { token, user } = await userAuthService.signIn(email);

    res.status(200).json({
      message: "Login successful",
      jwt: token,
      user,
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};


module.exports = {
  sendOTP,
  verifyOTP,
  isUserExist,
  signIn,
};
