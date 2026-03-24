const User = require("../Models/User");

// ✅ Get Top Donors (Leaderboard)
exports.getLeaderboard = async (req, res) => {
  try {
    const users = await User.find()
      .sort({ greenPoints: -1 }) // highest first
      .limit(10) // top 10 users
      .select("name email greenPoints"); // only needed fields

    res.status(200).json(users);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
