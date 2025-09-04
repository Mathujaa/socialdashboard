import React from "react";

function Stats({ totalPosts, activeUsers }) {
  return (
    <div className="stats-card">
      <h3>Quick Stats</h3>
      <p>Total posts: {totalPosts}</p>
      <p>Active users: {activeUsers}</p>
    </div>
  );
}

export default Stats;
