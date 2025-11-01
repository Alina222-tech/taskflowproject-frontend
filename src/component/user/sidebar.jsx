import React, { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(window.innerWidth > 768);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
      if (window.innerWidth > 768) {
        setIsOpen(true);
      } else {
        setIsOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);


  const sidebar = {
    width: isOpen ? "220px" : "0",
    overflow: "hidden",
    transition: "width 0.3s ease",
    minHeight: "100vh",
    backgroundColor: "#ffd700",
    color: "black",
    padding: isOpen ? "20px" : "0",
    borderRight: isOpen ? "5px solid bwhite" : "none",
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
    padding: "15px",
    color: "black",
    borderRadius: "8px",
    transition: "background 0.2s ease",
    fontWeight:"bold"
  };

  const activeLinkStyle = {
    backgroundColor: "black",
    color: "white",
    fontWeight:"bold"
  };

  const hrStyle = {
    border: "none",
    borderBottom: "5px solid black",
    margin: "10px 0",
  };

  const menuButton = {
    position: "fixed",
    top: "20px",
    left: isOpen ? "240px" : "20px",
    backgroundColor: "#ffd700",
    border: "none",
    padding: "10px",
    borderRadius: "10px",
    cursor: "pointer",
    zIndex: 1100,
    transition: "left 0.3s ease",
    display: isMobile ? "block" : "none",
  };

  return (
    <>
      {isMobile && (
        <button style={menuButton} onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      )}

      <div style={sidebar}>
        {isOpen && (
          <>
            <h2 style={heading}>User Panel</h2>
            <NavLink
              to="/user-dashboard/my-task"
              style={({ isActive }) =>
                isActive
                  ? { ...linkStyle, ...activeLinkStyle }
                  : linkStyle
              }
              onClick={() => isMobile && setIsOpen(false)}
            >
              My Task
            </NavLink>
            <hr style={hrStyle} />
          </>
        )}
      </div>
    </>
  );
};

export default Sidebar;
