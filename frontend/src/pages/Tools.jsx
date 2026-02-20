import React from "react";

const Tools = () => (
  <section className="page">
    <div className="header-row">
      <h2>Student Tools</h2>
      <button className="primary">Launch Tool</button>
    </div>
    <div className="grid">
      <div className="card">
        <h3>Resume Builder</h3>
        <p>AI-assisted resume templates with ATS checks.</p>
        <button>Build Resume</button>
      </div>
      <div className="card">
        <h3>Portfolio Builder</h3>
        <p>Generate a shareable portfolio and QR code.</p>
        <button>Create Portfolio</button>
      </div>
      <div className="card">
        <h3>Skill Quizzes</h3>
        <p>Assess your DSA and web dev readiness.</p>
        <button>Start Quiz</button>
      </div>
    </div>
  </section>
);

export default Tools;
