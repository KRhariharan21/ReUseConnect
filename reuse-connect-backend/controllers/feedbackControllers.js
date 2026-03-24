const Feedback = require("../models/Feedback");
const User = require("../models/User");

// ✅ Add Feedback (Receiver)
exports.addFeedback = async (req, res) => {
  try {
    const { rating, comment, donorId } = req.body;

    // validate rating
    if (!rating || rating < 1 || rating > 5) {
      return res.status(400).json({ message: "Rating must be between 1 and 5" });
    }

    const feedback = new Feedback({
      rating,
      comment,
      donorId
    });

    await feedback.save();

    // 🔥 Update Green Points for donor
    await User.findByIdAndUpdate(donorId, {
      $inc: { greenPoints: rating } // add rating as points
    });

    res.status(201).json({
      message: "Feedback submitted successfully"
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ✅ Get Feedback for a Donor
exports.getFeedbackByDonor = async (req, res) => {
  try {
    const feedbacks = await Feedback.find({
      donorId: req.params.donorId
    });

    res.status(200).json(feedbacks);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
