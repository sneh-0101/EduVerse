import React from "react";

const Projects = () => (
  <section className="page">
    <div className="header-row">
      <h2>Project Showcase</h2>
      <button className="primary">Add Project</button>
    </div>
    <div className="grid">
      <div className="card">
        <h3>Campus Buddy</h3>
        <p>Category: App · Rating: 4.8</p>
        <p>Tech: React, Firebase</p>
        <div className="tag-row">
          <span>Featured</span>
          <span>Mentor Reviewed</span>
        </div>
      </div>
      <div className="card">
        <h3>GreenPath</h3>
        <p>Category: IoT · Rating: 4.5</p>
        <p>Tech: Arduino, MQTT</p>
        <div className="tag-row">
          <span>Hackathon Winner</span>
        </div>
      </div>
      <div className="card">
        <h3>AI Study Coach</h3>
        <p>Category: AI · Rating: 4.7</p>
        <p>Tech: Python, LangChain</p>
        <div className="tag-row">
          <span>Trending</span>
        </div>
      </div>
    </div>
  </section>
);

export default Projects;
