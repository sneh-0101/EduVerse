import React from "react";

const Dashboard = () => (
  <section className="page">
    <div className="grid">
      <div className="card">
        <h2>Profile Strength</h2>
        <p>Complete 3 more sections to reach 90%.</p>
        <ul>
          <li>Add certificates</li>
          <li>Upload portfolio</li>
          <li>Verify GitHub link</li>
        </ul>
      </div>
      <div className="card">
        <h2>AI Career Insights</h2>
        <p>Recommended skills: React, Node.js, MongoDB</p>
        <button className="primary">View Recommendations</button>
      </div>
      <div className="card">
        <h2>Upcoming Challenges</h2>
        <p>Daily DSA Challenge · Starts 8:00 PM</p>
        <button>Join Challenge</button>
      </div>
    </div>
    <div className="panel">
      <h2>Innovation Feed</h2>
      <div className="feed">
        <div>
          <h3>Campus Buddy</h3>
          <p>New project showcased by Riya Sharma.</p>
        </div>
        <div>
          <h3>Hackathon Alert</h3>
          <p>Monthly AI Hackathon registrations open.</p>
        </div>
        <div>
          <h3>Leaderboard Update</h3>
          <p>You moved up to #12 in the Web Dev track.</p>
        </div>
      </div>
    </div>
  </section>
);

export default Dashboard;
