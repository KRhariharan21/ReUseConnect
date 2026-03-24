const express = require("express");
const router = express.Router();

const { getLeaderboard } = require("../controllers/leaderboardControllers");


// ✅ Get Top Donors (Leaderboard)
router.get("/leaderboard", getLeaderboard);


module.exports = router;
