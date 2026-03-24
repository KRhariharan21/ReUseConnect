const express = require("express");
const router = express.Router();

const {
  addFeedback,
  getFeedbackByDonor
} = require("../controllers/feedbackControllers");

const auth = require("../middleware/authMiddleware");


// ✅ Add feedback (Receiver → Donor)
router.post("/", auth, addFeedback);


// ✅ Get feedback for a specific donor
router.get("/:donorId", getFeedbackByDonor);


module.exports = router;
