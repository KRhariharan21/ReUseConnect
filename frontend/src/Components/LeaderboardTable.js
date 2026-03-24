import React from "react";

function LeaderboardTable({ users }) {
  return (
    <div style={styles.container}>
      <h2>🏆 Top Donors Leaderboard</h2>

      <table style={styles.table}>
        <thead>
          <tr>
            <th>Rank</th>
            <th>Name</th>
            <th>Green Points</th>
          </tr>
        </thead>

        <tbody>
          {users && users.length > 0 ? (
            users.map((user, index) => (
              <tr key={index}>
                <td>{index + 1}</td>
                <td>{user.name}</td>
                <td>{user.points}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="3">No donors yet</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

const styles = {
  container: {
    margin: "40px",
    textAlign: "center"
  },

  table: {
    width: "60%",
    margin: "auto",
    borderCollapse: "collapse"
  }
};

export default LeaderboardTable;
