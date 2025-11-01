import React, { useState } from "react";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Project = () => {
  const [project, setProject] = useState({
    name: "",
    description: "",
    deadline: "",
    members: "",
  });

  const inputHandler = (e) => {
    const { name, value } = e.target;
    setProject({
      ...project,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const projectData = {
        ...project,
        members: project.members.split(",").map((m) => m.trim()), 
      };

    const token = localStorage.getItem("token"); 

const response = await axios.post(
  "https://taskflowproject-backend.vercel.app/leader/create",
  projectData,
  {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
  }
);
      

      toast.success("Project added successfully!");
      setProject({
        name: "",
        description: "",
        deadline: "",
        members: "",
      });
    } catch (error) {
      if (error?.response?.data?.message) {
        toast.error(error.response.data.message);
      } else {
        toast.error("Something went wrong.");
      }
    }
  };

  return (
    <div className="create-project">
      <div className="project-container">
        <h1>Create Project</h1>
        <form onSubmit={handleSubmit}>
          <label>Title of Project:</label>
          <div className="project-input">
            <input
              type="text"
              placeholder="Enter project title"
              name="name"
              value={project.name}
              onChange={inputHandler}
              required
            />
          </div>

          <label>Description of Project:</label>
          <div className="project-input1">
            <input
              type="text"
              placeholder="Enter project description"
              name="description"
              value={project.description}
              onChange={inputHandler}
              required
            />
          </div>

          <label>Deadline of Project:</label>
          <div className="project-input">
            <input
              type="date"
              name="deadline"
              value={project.deadline}
              onChange={inputHandler}
              required
            />
          </div>

          <label>Members of Project:</label>
          <div className="project-input">
            <input
              type="text"
              placeholder="e.g., user1@example.com, user2@example.com"
              name="members"
              value={project.members}
              onChange={inputHandler}
              required
            />
          </div>

          <button type="submit">Add Project</button>
        </form>
      </div>
      <ToastContainer position="top-right" autoClose={3000} />
    </div>
  );
};

export default Project;
