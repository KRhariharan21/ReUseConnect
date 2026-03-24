import React, { useEffect, useState } from "react";
import API from "../services/api";
import LeaderboardTable from "../Components/LeaderboardTable";

function Leaderboard() {

  const [donors, setDonors] = useState([]);

  useEffect(() => {
    fetchLeaderboard();
  }, []);

  const fetchLeaderboard = async () => {
    try {
      const res = await API.get("/leaderboard");
      setDonors(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div style={{ padding: "30px" }}>

      <h2>Top Donors Leaderboard</h2>

      <LeaderboardTable donors={donors} />

    </div>
  );
}

export default Leaderboard;
