
import React from "react";
import { Routes, Route } from "react-router-dom";
import Sidebar from "../component/user/sidebar";
import MyTask from "../component/user/mytask";



const User = () => {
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
       
          <Route path="my-task" element={<><h2 style={{textAlign:"center", marginTop:"40px", color:"#ffd700", fontSize:"40px"}}>Welcome To User Dashbrard</h2><MyTask/></>}></Route>

       
        
        </Routes>
      </div>
    </div>
  );
};

export default User;
