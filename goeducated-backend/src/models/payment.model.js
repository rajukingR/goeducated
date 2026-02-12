const mongoose = require("mongoose");

const paymentSchema = new mongoose.Schema(
  {
    paymentId: { type: String, required: true, unique: true },

    studentId: { type: mongoose.Schema.Types.ObjectId, ref: "Student", required: true },

    type: { type: String, enum: ["course_purchase", "tuition", "fee", "subscription"] },
    amount: { type: Number, required: true },
    currency: { type: String, default: "USD" },

    courseId: mongoose.Schema.Types.ObjectId,
    courseName: String,

    paymentMethod: String,
    transactionId: String,

    status: {
      type: String,
      enum: ["pending", "completed", "failed", "refunded"],
      default: "pending",
    },

    paymentDate: Date,
    invoiceUrl: String,
    receiptUrl: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model("Payment", paymentSchema);
