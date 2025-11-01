import React, { useEffect, useState } from "react";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const MyProjects = () => {
  const [projects, setProjects] = useState([]);

  const fetchProjects = async () => {
    try {
      const token = localStorage.getItem("token"); 

      if (!token) {
        toast.error("No token found. Please log in again.");
        return;
      }

      const { data } = await axios.get("https://taskflowproject-backend.vercel.app/leader/my-projects", {
        headers: {
          Authorization: `Bearer ${token}`, 
        },
      });

      if (data.success) {
        setProjects(data.projects);
      } else {
        toast.error(data.message || "Failed to fetch projects.");
      }
    } catch (error) {
      if (error?.response?.data?.message) {
        toast.error(error.response.data.message);
      } else {
        toast.error("Something went wrong while fetching projects.");
      }
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  return (
    <div className="my-projects" style={{ padding: "20px" }}>
      <ToastContainer position="top-right" autoClose={3000} />
      <h1>My Projects</h1>

      {projects.length === 0 ? (
        <p>No projects found.</p>
      ) : (
        projects.map((project) => (
          <div
            key={project._id}
           className="card"
          >
            <h2>{project.name}</h2>
            <p>{project.description}</p>
            <p>
              <strong>Deadline:</strong>{" "}
              {new Date(project.deadline).toLocaleString()}
            </p>
          
          <p>
  <strong>Members:</strong>{" "}
  {project.Member && project.Member.length > 0
    ? project.Member.map((m) => m.name).join(", ")
    : "No members"}
</p>

          </div>
        ))
      )}
    </div>
  );
};

export default MyProjects;
