import React from "react";

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <h3>Quick Stats</h3>
      <div style={{marginTop: 8}}>
        <div>Total posts: <span className="stat">—</span></div>
        <div style={{marginTop:10}}>Active users: <span className="stat">—</span></div>
      </div>
    </aside>
  );
}
