const mongoose = require("mongoose");

const feedbackSchema = new mongoose.Schema({
  rating: {
    type: Number,
    required: true,
    min: 1,
    max: 5
  },

  comment: {
    type: String,
    trim: true
  },

  donorId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },

  receiverId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },

  itemId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Item"
  },

  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.models.Feedback || mongoose.model("Feedback", feedbackSchema);

