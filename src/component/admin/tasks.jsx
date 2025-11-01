import axios from "axios";
import React, { useState, useEffect } from "react";
import { toast } from "react-toastify";

const Task = () => {
  const [tasks, setTasks] = useState([]);

  const fetchTasks = async () => {
    try {
      const token = localStorage.getItem("token");

      if (!token) {
        toast.error("No token found. Please log in again.");
        return;
      }

      const { data } = await axios.get("https://taskflowproject-backend.vercel.app/admin/tasks", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (data.success) {
        setTasks(data.tasks);
      } else {
        toast.error("Error fetching tasks.");
      }
    } catch (error) {
      if (error?.response?.data?.message) {
        toast.error(error.response.data.message);
      } else {
        toast.error("Something went wrong while fetching tasks.");
      }
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const deleteTask = async (id) => {
    try {
      const token = localStorage.getItem("token");

      if (!token) {
        toast.error("No token found. Please log in again.");
        return;
      }

      const { data } = await axios.delete(
        `https://taskflowproject-backend.vercel.app/admin/delete-task/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (data.success) {
        toast.success("Task deleted successfully.");
        setTasks((prev) => prev.filter((t) => t._id !== id)); // ✅ remove deleted task from UI
      } else {
        toast.error("Failed to delete task.");
      }
    } catch (error) {
      if (error?.response?.data?.message) {
        toast.error(error.response.data.message);
      } else {
        toast.error("Something went wrong while deleting task.");
      }
    }
  };

  return (
    <div className="my-projects" style={{ padding: "20px" }}>
      <h1>All Tasks</h1>
      {tasks.length === 0 ? (
        <p>No tasks found.</p>
      ) : (
        tasks.map((item) => (
          <div
            className="card"
            key={item._id}>
        
          
            <p><strong>Name:</strong> {item.name}</p>
            <p><strong>Description:</strong> {item.description}</p>
            <p><strong>Status:</strong> {item.status}</p>
            <p><strong>Assigned To:</strong> {item.assignedTo}</p>
            <p><strong>Due Date:</strong> {new Date(item.dueDate).toLocaleString()}</p>

            <button
              style={{
                backgroundColor: "red",
                color: "white",
                padding: "10px",
                border: "none",
                cursor: "pointer",
                borderRadius: "5px",
              }}
              onClick={() => deleteTask(item._id)} // ✅ fixed
            >
              Delete
            </button>
          </div>
        ))
      )}
    </div>
  );
};

export default Task;
