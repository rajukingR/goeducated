const mongoose = require("mongoose");

const messageSchema = new mongoose.Schema(
  {
    conversationId: String,

    senderId: { type: mongoose.Schema.Types.ObjectId, required: true },
    senderName: String,
    senderType: { type: String, enum: ["student", "instructor", "admin"] },

    recipientId: { type: mongoose.Schema.Types.ObjectId, required: true },
    recipientName: String,
    recipientType: { type: String, enum: ["student", "instructor", "admin"] },

    subject: String,
    content: { type: String, required: true },
    attachments: [String],

    read: { type: Boolean, default: false },
    readAt: Date,

    parentMessageId: mongoose.Schema.Types.ObjectId,
  },
  { timestamps: true }
);

module.exports = mongoose.model("Message", messageSchema);
