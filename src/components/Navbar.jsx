import React from "react";

function Navbar({ onProfileClick }) {
  return (
    <nav className="navbar">
      <h2>Social Dashboard</h2>
      <button className="profile-btn" onClick={onProfileClick}>
        Profile
      </button>
    </nav>
  );
}

export default Navbar;
