import React, { useState, useEffect } from "react";

import { createCookieSessionStorage, NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";


const Sidebar = () => {
  const [isopen,setisopen]=useState(false)
  const [ismobile,setismobile]=useState(window.innerWidth <= 768)

  useEffect(()=>{
    const handleResize=()=>{
      setismobile(window.innerWidth  <= 768)

      if(window.innerWidth > 768)
        setisopen(true)
      
      else  setisopen(false)
}
window.addEventListener("resize",handleResize)


handleResize()
return ()=>window.removeEventListener("resize",handleResize)
    
  },[])




  const sidebarStyle = {
    width: isopen ? "220px" : ismobile ? "0px" :"220px",
    minHeight: "100vh",
   backgroundColor: "#ffd700",
   color:"black",
    padding: isopen || !ismobile ? "20px" :"0",
    borderRight: isopen || ismobile ? "5px solid #ccc" : "none",
    overflowX:"hidden",
    transition : "all 0.3 ease",
    position : ismobile ? "fixed" : "relative",
    top:0,
    left:0,
    zIndex:100
  };

  const headingStyle = {
    textAlign: "center",
    fontSize: "20px",
    fontWeight: "bold",
    marginBottom: "20px",
    color: "#333",
  };

  const linkStyle = {
    display: "block",
    textDecoration: "none",
    color: "black",
    padding: "10px 15px",
    borderRadius: "5px",
    marginBottom: "10px",
  };

  const activeLinkStyle = {
    backgroundColor: "black",
    color:"white",
    fontWeight: "bold",
  };

  const hrStyle = {
    border: "none",
    borderBottom: "4px solid black",
    margin: "8px 0",
  };

  const menu={
    position:"fixed",
    top:"20px",
    left : isopen ? "240px" :"20px",
       backgroundColor: "#ffd700",
       color:"white",
       borderr:"none",
       padding:"10px",
       borderRadius:"10px",
       cursor:"pointer",
       zIndex:1100,
           transition: "left 0.3s ease",
    display: ismobile ? "block" : "none", 
  }

  return (

<>
    {ismobile && (
      <button onClick={()=>setisopen(!isopen)} style={menu}>
      {isopen ? <X size={24} /> : <Menu size={24} />}</button>
    )}

    {(isopen || !ismobile) && (


    <div style={sidebarStyle}>
      <h2 style={headingStyle}>Team Leader Panel</h2>

    

      <NavLink
        to="/TeamLeader-dashboard/create-projects"
        style={({ isActive }) => (isActive ? { ...linkStyle, ...activeLinkStyle } : linkStyle)}
        onClick={()=> ismobile && setisopen(false)}
      >
        Create Projects
      </NavLink>
      <hr style={hrStyle} />

      <NavLink
        to="/TeamLeader-dashboard/my-projects"
        style={({ isActive }) => (isActive ? { ...linkStyle, ...activeLinkStyle } : linkStyle)}
        onClick={()=> ismobile && setisopen(false)}
      >
        My Projects
      </NavLink>
      <hr style={hrStyle} />

      <NavLink
        to="/TeamLeader-dashboard/tasks"
        style={({ isActive }) => (isActive ? { ...linkStyle, ...activeLinkStyle } : linkStyle)}
        onClick={()=> ismobile && setisopen(false)}
      >
        Tasks
      </NavLink>
      <hr style={hrStyle} />
    </div>
    )}

    </>
  );
};

export default Sidebar;
