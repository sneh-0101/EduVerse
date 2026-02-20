import React from "react";

const Forum = () => (
  <section className="page">
    <div className="header-row">
      <h2>Community Forum</h2>
      <button className="primary">Ask Question</button>
    </div>
    <div className="panel">
      <div className="forum-item">
        <div>
          <h3>How to prepare for ML hackathons?</h3>
          <p>Category: AI · 24 upvotes · 8 answers</p>
        </div>
        <button>View</button>
      </div>
      <div className="forum-item">
        <div>
          <h3>Best resources for system design?</h3>
          <p>Category: Web Dev · 12 upvotes · 4 answers</p>
        </div>
        <button>View</button>
      </div>
    </div>
  </section>
);

export default Forum;
