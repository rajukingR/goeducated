const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  userNo: {
    type: String,
    required: true,
    unique: true,
  },
  userCount: {
    type: Number,
    default: 0,
  },

  createdAt: {
    type: Date,
    default: Date.now,  },
});

const MemberCounter = mongoose.model("usercounter", userSchema);

module.exports = MemberCounter;
