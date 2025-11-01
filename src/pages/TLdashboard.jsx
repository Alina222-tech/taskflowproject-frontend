
import React from "react";
import { Routes, Route } from "react-router-dom";
import Sidebar from "../component/teamleader/sidebar";

import Project from "../component/teamleader/createproject";
import MyProjects from "../component/teamleader/myprojects";
import Tasks from "../component/teamleader/tasks";


const Leader = () => {
  const containerStyle = {
    display: "flex",
    minHeight: "100vh",
  };

  const contentStyle = {
    flex: 1,
    padding: "20px",
  };

  return (
    <div style={containerStyle}>
      <Sidebar />
      <div style={contentStyle}>
        <Routes>
       
          <Route path="create-projects" element={<><h2 style={{textAlign:"center", marginTop:"40px", color:"#ffd700", fontSize:"40px"}}>Welcome To Team Leader Dashboard</h2><Project /></>}></Route>

          <Route path="my-projects" element={<MyProjects />} />
          <Route path="tasks" element={<Tasks />} />
        
        </Routes>
      </div>
    </div>
  );
};

export default Leader;
