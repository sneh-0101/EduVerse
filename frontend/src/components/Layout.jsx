import React from "react";
import { NavLink } from "react-router-dom";

const Layout = ({ children }) => (
  <div className="app-shell">
    <aside className="sidebar">
      <div className="brand">EduVerse</div>
      <nav>
        <NavLink to="/">Dashboard</NavLink>
        <NavLink to="/projects">Projects</NavLink>
        <NavLink to="/courses">Learning</NavLink>
        <NavLink to="/challenges">Challenges</NavLink>
        <NavLink to="/tools">Tools</NavLink>
        <NavLink to="/forum">Community</NavLink>
        <NavLink to="/jobs">Jobs</NavLink>
        <NavLink to="/admin">Admin</NavLink>
      </nav>
    </aside>
    <main className="content">
      <header className="topbar">
        <div>
          <h1>Student Innovation Platform</h1>
          <p>Build, learn, collaborate, and launch your career.</p>
        </div>
        <div className="profile-pill">Riya Sharma</div>
      </header>
      {children}
    </main>
  </div>
);

export default Layout;
