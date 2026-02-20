import React from "react";
import { Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard.jsx";
import Projects from "./pages/Projects.jsx";
import Courses from "./pages/Courses.jsx";
import Challenges from "./pages/Challenges.jsx";
import Tools from "./pages/Tools.jsx";
import Forum from "./pages/Forum.jsx";
import Jobs from "./pages/Jobs.jsx";
import Admin from "./pages/Admin.jsx";
import Layout from "./components/Layout.jsx";

const App = () => (
  <Layout>
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/projects" element={<Projects />} />
      <Route path="/courses" element={<Courses />} />
      <Route path="/challenges" element={<Challenges />} />
      <Route path="/tools" element={<Tools />} />
      <Route path="/forum" element={<Forum />} />
      <Route path="/jobs" element={<Jobs />} />
      <Route path="/admin" element={<Admin />} />
    </Routes>
  </Layout>
);

export default App;
