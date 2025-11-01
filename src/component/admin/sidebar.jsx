import React, { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);


  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
      if (window.innerWidth > 768) setIsOpen(true); 
      else setIsOpen(false); 
    };
    window.addEventListener("resize", handleResize);
    handleResize(); 
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const sidebar = {
    width: isOpen ? "220px" : isMobile ? "0" : "220px",
    minHeight: "100vh",
    backgroundColor: "#ffd700",
    color: "black",
    padding: isOpen || !isMobile ? "20px" : "0",
    borderRight: isOpen || !isMobile ? "5px solid #ccc" : "none",
    overflowX: "hidden",
    transition: "all 0.3s ease",
    position: isMobile ? "fixed" : "relative",
    top: 0,
    left: 0,
    zIndex: 1000,
  };

  const heading = {
    textAlign: "center",
    fontSize: "20px",
    fontWeight: "bold",
    marginBottom: "20px",
    color: "#333",
  };

  const linkStyle = {
    textDecoration: "none",
    display: "block",
    padding: "15px 20px",
    color: "black",
    borderRadius: "8px",
    transition: "0.3s ease",
    fontSize:"bold"
  };

  const activeLinkStyle = {
    backgroundColor: "black",
    color: "white",
    fontWeight: "bold",
  };

  const hrStyle = {
    border: "none",
    borderBottom: "2px solid black",
    margin: "10px 0",
  };

  const menuButton = {
    position: "fixed",
    top: "20px",
    left: isOpen ? "240px" : "20px",
   backgroundColor: "#ffd700",
    color: "white",
    border: "none",
    padding: "10px",
    borderRadius: "8px",
    cursor: "pointer",
    zIndex: 1100,
    transition: "left 0.3s ease",
    display: isMobile ? "block" : "none", 
  };

  return (
    <>
 
      {isMobile && (
        <button onClick={() => setIsOpen(!isOpen)} style={menuButton}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      )}

    
      <div style={sidebar}>
        {(isOpen || !isMobile) && (
          <>
            <h2 style={heading}>Admin Panel</h2>

            <NavLink
              to="/admin-dashboard/dashboard"
              style={({ isActive }) =>
                isActive ? { ...linkStyle, ...activeLinkStyle } : linkStyle
              }
              onClick={() => isMobile && setIsOpen(false)}
            >
              Dashboard
            </NavLink>
            <hr style={hrStyle} />

            <NavLink
              to="/admin-dashboard/User"
              style={({ isActive }) =>
                isActive ? { ...linkStyle, ...activeLinkStyle } : linkStyle
              }
              onClick={() => isMobile && setIsOpen(false)}
            >
              Users
            </NavLink>
            <hr style={hrStyle} />

            <NavLink
              to="/admin-dashboard/project"
              style={({ isActive }) =>
                isActive ? { ...linkStyle, ...activeLinkStyle } : linkStyle
              }
              onClick={() => isMobile && setIsOpen(false)}
            >
              Projects
            </NavLink>
            <hr style={hrStyle} />

            <NavLink
              to="/admin-dashboard/task"
              style={({ isActive }) =>
                isActive ? { ...linkStyle, ...activeLinkStyle } : linkStyle
              }
              onClick={() => isMobile && setIsOpen(false)}
            >
              Tasks
            </NavLink>
            <hr style={hrStyle} />
          </>
        )}
      </div>
    </>
  );
};

export default Sidebar;
