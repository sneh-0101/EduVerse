import React from "react";

const Admin = () => (
  <section className="page">
    <div className="header-row">
      <h2>Admin Control Center</h2>
      <button className="primary">Generate Report</button>
    </div>
    <div className="grid">
      <div className="card">
        <h3>Platform Stats</h3>
        <p>Users: 8,240 · Projects: 1,140 · Jobs: 240</p>
      </div>
      <div className="card">
        <h3>Moderation Queue</h3>
        <p>15 projects awaiting review.</p>
        <button>Review</button>
      </div>
      <div className="card">
        <h3>Course Library</h3>
        <p>Update tutorials and upload new PDFs.</p>
        <button>Manage</button>
      </div>
    </div>
  </section>
);

export default Admin;
