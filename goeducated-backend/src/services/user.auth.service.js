const jwt = require("jsonwebtoken");
const User = require("../models/user.model.js");
const transporter = require("../config/emailConfig");
const generateOTP = require("../utils/generateOTP");
const EOTP = require("../models/emailotp.model.js");
const OTP = require("../models/otp.model.js");

const fs = require("fs").promises;
const path = require("path");

const UserCount = require("../models/usercounter.model.js");

const isUserExist = async (email) => {
  try {
    const user = await User.findOne({ email });

    return user || null;
  } catch (error) {
    console.error(`Error fetching user: ${error.message}`);
    throw new Error("Internal Server Error");
  }
};

const sendOTP = async (email) => {
  try {
    const otp = generateOTP();
    console.log(otp);
    await EOTP.findOneAndUpdate(
      { email },
      { otp, createdAt: Date.now() },
      { upsert: true, new: true }
    );

    // Read the HTML template
    const templatePath = path.join(__dirname, "verificationOTP.html");
    let htmlTemplate = await fs.readFile(templatePath, "utf-8");

    // Replace placeholders with actual values
    htmlTemplate = htmlTemplate.replace("{{OTP}}", otp);

    const mailOptions = {
      from: `"Go Educated" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: "Your Email Verification OTP Code",
      html: htmlTemplate,
    };

    await transporter.sendMail(mailOptions);
  } catch (error) {
    console.error(`Error sending OTP: ${error.message}`);
    throw new Error("Error sending OTP", error);
  }
};

const verifyOTP = async (email, otp, userdata) => {
  try {
    const otpRecord = await EOTP.findOne({ email, otp });
    if (otpRecord) {
      await EOTP.deleteOne({ email }); // Remove OTP after successful verification

      // Create the user after OTP verification
      const user = await createUser(userdata);

      // Generate JWT after user creation
      const token = jwt.sign(
        { email: user.email, userId: user._id },
        process.env.SECRET_KEY,
        {
          expiresIn: "4h",
        }
      );

      return token; // Return the generated token
    } else {
      throw new Error("Invalid OTP");
    }
  } catch (error) {
    console.error(`Error verifying OTP: ${error.message}`);
    throw new Error("Error verifying OTP");
  }
};


const createUser = async (userdata, admin) => {
  try {
    const {
      fullName,
      email,
      mobileNo,
      dob,
      gender,
      userPhoto,
      addressLane1,
      country,
      state,
      city,
      pincode,
      roleName, // 👈 optional if passed, else defaults to "Student"
    } = userdata;

    console.log(userdata);

    const isUserExist = await User.findOne({ email });

    if (isUserExist) {
      throw new Error("User email already in use");
    }

    let counter = await UserCount.findOne();
    const currentYear = new Date().getFullYear();
    let userGEId;

    if (!counter) {
      counter = new UserCount({ userNo: "00001", userCount: 1 });
      userGEId = `GE${currentYear}00001`;
    } else {
      counter.userCount += 1;

      const currentCount = counter.userCount.toString().padStart(5, "0");
      counter.userNo = (parseInt(counter.userNo) + 1)
        .toString()
        .padStart(5, "0");

      userGEId = `GE${currentYear}${currentCount}`;
    }

    await counter.save();

    // ✅ Create user with default roleName as "Student"
    const user = await User.create({
      userGEId,
      fullName,
      email,
      mobileNo,
      dob,
      gender,
      userPhoto,
      addressLane1,
      country,
      state,
      city,
      pincode,
      roleName: roleName || "Student", // 👈 ensures default if not passed
    });

    console.log("user created: ", user);

    return user;
  } catch (error) {
    console.log("error - ", error.message);
    throw new Error(error.message);
  }
};



const signIn = async (email) => {
  try {
    const user = await User.findOne({ email });

    if (!user) {
      throw new Error("User not found");
    }

    // Generate JWT token
    const token = jwt.sign(
      { email: user.email, userId: user._id },
      process.env.SECRET_KEY,
      { expiresIn: "4h" }
    );

    // ✅ Include roleName here
    return {
      token,
      user: {
        _id: user._id,
        userGEId: user.userGEId,
        fullName: user.fullName,
        mobileNo: user.mobileNo,
        email: user.email,
        roleName: user.roleName, // 👈 Added this line
      },
    };
  } catch (error) {
    console.error(`Error in signIn: ${error.message}`);
    throw new Error(error.message);
  }
};


module.exports = {
  sendOTP,
  createUser,
  verifyOTP,
  isUserExist,
  signIn,
};
