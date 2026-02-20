import React from "react";

const Challenges = () => (
  <section className="page">
    <div className="header-row">
      <h2>Challenges & Hackathons</h2>
      <button className="primary">Submit Entry</button>
    </div>
    <div className="grid">
      <div className="card">
        <h3>Daily Challenge</h3>
        <p>Complete one DSA problem per day.</p>
        <button>Start</button>
      </div>
      <div className="card">
        <h3>Weekly Contest</h3>
        <p>Compete for a top 100 leaderboard spot.</p>
        <button>Register</button>
      </div>
      <div className="card">
        <h3>Monthly Hackathon</h3>
        <p>Theme: Sustainable campuses.</p>
        <button>Join Team</button>
      </div>
    </div>
  </section>
);

export default Challenges;
