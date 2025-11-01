import React from "react";
import Sidebar from "../component/admin/sidebar";
import Dashboard from "../component/admin/dashboard";
import User from "../component/admin/users";
import Project from "../component/admin/projects";
import Task from "../component/admin/tasks";
import { Routes, Route } from "react-router-dom";

const Admin = () => {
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
      
          <Route
            path="/dashboard"
            element={
              <>
                <h1
                  style={{
                    color: "#ffd700",
                    textAlign: "center",
                    marginTop: "40px",
                    fontSize: "40px",

                  }}
                >
                  Welcome To Admin Dashboard
                </h1>
                <Dashboard />
              </>
            }
          />

     
          <Route path="/user" element={<User />} />
          <Route path="/project" element={<Project />} />
          <Route path="/task" element={<Task />} />
        </Routes>
      </div>
    </div>
  );
};

export default Admin;
