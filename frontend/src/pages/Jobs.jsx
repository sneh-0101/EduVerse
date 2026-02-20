import React from "react";

const Jobs = () => (
  <section className="page">
    <div className="header-row">
      <h2>Internships & Jobs</h2>
      <button className="primary">Post Job</button>
    </div>
    <div className="grid">
      <div className="card">
        <h3>Frontend Intern</h3>
        <p>Location: Remote · Skills: React, Tailwind</p>
        <button>Apply</button>
      </div>
      <div className="card">
        <h3>Data Science Fellow</h3>
        <p>Location: Bengaluru · Skills: Python, SQL</p>
        <button>Apply</button>
      </div>
      <div className="card">
        <h3>IoT Engineer</h3>
        <p>Location: Pune · Skills: Embedded C</p>
        <button>Apply</button>
      </div>
    </div>
  </section>
);

export default Jobs;
