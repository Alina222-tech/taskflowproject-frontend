import React, { useEffect, useState } from "react";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Task = () => {
  const [projects, setProjects] = useState([]);
  const [selectedProject, setSelectedProject] = useState("");
  const [members, setMembers] = useState([]);
  const [task, setTask] = useState({
    name: "",
    description: "",
    duedate: "",
    assignedto: "",
    memberName: "",
  });

  const token = localStorage.getItem("token");

  // ✅ Fetch projects of the logged-in leader
  const fetchProjects = async () => {
    try {
      const { data } = await axios.get("https://taskflowproject-backend.vercel.app/leader/my-projects", {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (data.success) {
        setProjects(data.projects);
      } else {
        toast.error(data.message || "Failed to fetch projects.");
      }
    } catch (error) {
      toast.error("Error fetching projects.");
    }
  };

  // ✅ Load project members when a project is selected
  const handleProjectSelect = (projectId) => {
    setSelectedProject(projectId);
    const project = projects.find((p) => p._id === projectId);
    setMembers(project?.Member || []);
    setTask({
      name: "",
      description: "",
      duedate: "",
      assignedto: "",
      memberName: "",
    });
  };

  // ✅ Handle basic text field changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setTask((prev) => ({ ...prev, [name]: value }));
  };

  // ✅ Handle datalist member selection correctly
  const handleMemberInput = (e) => {
    const name = e.target.value.trim();
    setTask((prev) => ({ ...prev, memberName: name }));

    // Match exactly a full name or email
    const found = members.find(
      (m) =>
        m.name.toLowerCase() === name.toLowerCase() ||
        m.email.toLowerCase() === name.toLowerCase()
    );

    // ✅ Assign ObjectId if valid
    if (found) {
      setTask((prev) => ({ ...prev, assignedto: found._id }));
    } else {
      setTask((prev) => ({ ...prev, assignedto: "" }));
    }
  };

  // ✅ Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !selectedProject ||
      !task.name.trim() ||
      !task.description.trim() ||
      !task.duedate ||
      !task.assignedto
    ) {
      toast.error("All fields are required!");
      return;
    }

    try {
      const { data } = await axios.post(
        "https://taskflowproject-backend.vercel.app/leader/assign-task",
        {
          name: task.name,
          description: task.description,
          duedate: task.duedate,
          assignedto: task.assignedto,
          projectId: selectedProject,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      if (data.success) {
        toast.success("Task assigned successfully!");
        setTask({
          name: "",
          description: "",
          duedate: "",
          assignedto: "",
          memberName: "",
        });
      } else {
        toast.error(data.message || "Failed to assign task.");
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Error assigning task.");
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  return (
    <div className="create-project">
      <div className="project-container">
        <h1>Assign Task</h1>
        <form onSubmit={handleSubmit}>
          {/* ✅ Select Project */}
          <label>Select Project:</label>
          <div className="project-input">
            <select
              value={selectedProject}
              onChange={(e) => handleProjectSelect(e.target.value)}
              required
            >
              <option value="">Select Project</option>
              {projects.map((p) => (
                <option key={p._id} value={p._id}>
                  {p.name}
                </option>
              ))}
            </select>
          </div>

          {selectedProject && (
            <>
              {/* ✅ Task Name */}
              <label>Task Name:</label>
              <div className="project-input">
                <input
                  type="text"
                  name="name"
                  value={task.name}
                  onChange={handleChange}
                  placeholder="Enter task name"
                  required
                />
              </div>

              {/* ✅ Task Description */}
              <label>Task Description:</label>
              <div className="project-input1">
                <input
                  type="text"
                  name="description"
                  value={task.description}
                  onChange={handleChange}
                  placeholder="Enter task description"
                  required
                />
              </div>

              {/* ✅ Due Date */}
              <label>Due Date:</label>
              <div className="project-input">
                <input
                  type="date"
                  name="duedate"
                  value={task.duedate}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* ✅ Assign To */}
              <label>Assign To:</label>
              <div className="project-input">
                <input
                  type="text"
                  list="memberList"
                  placeholder="Type or select member name"
                  value={task.memberName}
                  onChange={handleMemberInput}
                  required
                />
                <datalist id="memberList">
                  {members.map((m) => (
                    <option key={m._id} value={m.name}>
                      {m.name} ({m.email})
                    </option>
                  ))}
                </datalist>
              </div>

              {/* ✅ Show email of selected member */}
              {task.assignedto && (
                <p style={{ fontSize: "14px", color: "green" }}>
                  ✅ Selected Member:{" "}
                  {
                    members.find((m) => m._id === task.assignedto)?.email ||
                    "Unknown"
                  }
                </p>
              )}

              <button type="submit">Assign Task</button>
            </>
          )}
        </form>
      </div>

      <ToastContainer position="top-right" autoClose={3000} />
    </div>
  );
};

export default Task;
