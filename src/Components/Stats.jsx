import React from "react";
import "./Stats.css";

export default function Stats() {
  return (
    <div className="stats-container">
      <div className="stat">
        <h2>+5K</h2>
        <p>Views</p>
      </div>
      <div className="seperate-bar">|</div>
      <div className="stat">
        <h2>+20</h2>
        <p>Projects</p>
      </div>
    <div className="seperate-bar">|</div>
      <div className="stat">
        <h2>+500</h2>
        <p>Likes</p>
      </div>
    </div>
  );
}
