import React from "react";

const Courses = () => (
  <section className="page">
    <div className="header-row">
      <h2>Learning Resources</h2>
      <button className="primary">Upload Resource</button>
    </div>
    <div className="grid">
      <div className="card">
        <h3>DSA Foundations</h3>
        <p>Type: Tutorial · Progress: 60%</p>
        <button>Continue</button>
      </div>
      <div className="card">
        <h3>Python for Data Science</h3>
        <p>Type: Video · Progress: 25%</p>
        <button>Resume</button>
      </div>
      <div className="card">
        <h3>Web Dev Cheat Sheets</h3>
        <p>Type: PDF · Progress: 100%</p>
        <button>Download</button>
      </div>
    </div>
  </section>
);

export default Courses;
