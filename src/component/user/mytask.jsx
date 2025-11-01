import React, { useEffect, useState } from "react";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const MyTask = () => {
  const [tasks, setTasks] = useState([]);
  const [commentTexts, setCommentTexts] = useState({});
  const token = localStorage.getItem("token");

  // ✅ Fetch tasks for logged-in member
  const fetchTasks = async () => {
    try {
      const response = await axios.get("https://taskflowproject-backend.vercel.app/member/my-tasks", {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (response.data.success) {
        setTasks(response.data.tasks);
      }
    } catch (error) {
      toast.error("Error fetching tasks");
      console.error(error);
    }
  };

  // ✅ Update task status
  const updateStatus = async (taskId, status) => {
    try {
      const response = await axios.put(
        "https://taskflowproject-backend.vercel.app/member/update-status",
        { taskId, status },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      if (response.data.success) {
        toast.success("Status updated successfully");
        fetchTasks();
      }
    } catch (error) {
      toast.error("Error updating status");
      console.error(error);
    }
  };

  // ✅ Add comment
  const addComment = async (taskId, text) => {
    if (!text?.trim()) {
      toast.warning("Comment cannot be empty");
      return;
    }
    try {
      const response = await axios.post(
        "https://taskflowproject-backend.vercel.app/member/add-comment",
        { taskId, text },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      if (response.data.success) {
        toast.success("Comment added successfully");
        setCommentTexts((prev) => ({ ...prev, [taskId]: "" }));
        fetchTasks();
      }
    } catch (error) {
      toast.error("Error adding comment");
      console.error(error);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleCommentChange = (taskId, text) => {
    setCommentTexts((prev) => ({ ...prev, [taskId]: text }));
  };

  return (
    <div className="project-container" style={{ padding: "20px", color:"white" }}>
      <h1 style={{ textAlign: "center", color: "white" }}>My Tasks</h1>
      <ToastContainer />

      {tasks.length === 0 ? (
        <p style={{ textAlign: "center", color: "white" }}>No tasks assigned yet.</p>
      ) : (
        tasks.map((task) => (
          <div
            key={task._id}
            style={{
              backgroundColor: "#1f2a38",
              padding: "20px",
              marginBottom: "30px",
              borderRadius: "10px",
              boxShadow: "0 0 15px rgba(255, 215, 0, 0.3)",
              color: "white",
            }}
          >
            <h3>{task.name}</h3>
            <p>{task.description}</p>
            <p><strong>Status:</strong> {task.status}</p>
            <p><strong>Project:</strong> {task.project?.name || "N/A"}</p>
            <p><strong>Assigned To:</strong> {task.assignedto?.name || "N/A"}</p>

            <div style={{ marginTop: "10px" }}>
              <input
                type="text"
                value={commentTexts[task._id] || ""}
                onChange={(e) => handleCommentChange(task._id, e.target.value)}
                placeholder="Add a comment..."
                style={{
                  width: "100%",
                  height: "40px",
                  borderRadius: "5px",
                  border: "none",
                  padding: "10px",
                  marginBottom: "10px",
                }}
              />
              <button
                onClick={() => addComment(task._id, commentTexts[task._id])}
                style={{
                  backgroundColor: "#ffd700",
                  color: "black",
                  width: "100%",
                  height: "45px",
                  border: "none",
                  borderRadius: "8px",
                  fontWeight: "bold",
                  fontSize: "16px",
                }}
              >
                Add Comment
              </button>
            </div><div style={{ marginTop: "15px" }}>
  <button
    onClick={() => updateStatus(task._id, "Done")} 
    style={{
      backgroundColor: task.status === "Done" ? "red" : "#4caf50", 
      color: "white",
      width: "100%",
      height: "45px",
      border: "none",
      borderRadius: "8px",
      fontWeight: "bold",
      fontSize: "16px",
      cursor: task.status === "Done" ? "not-allowed" : "pointer", // optional: disable pointer
    }}
    disabled={task.status === "Done"} 
  >
    {task.status === "Done" ? "Completed" : "Mark as Completed"}
  </button>
</div>


            <div style={{ marginTop: "20px" }}>
              <strong>Comments:</strong>
              {task.comments && task.comments.length > 0 ? (
                task.comments.map((c, i) => (
                  <p key={i} style={{ fontSize: "14px", color: "#ddd" }}>
                    • <strong>{c.user?.name || "Anonymous"}:</strong> {c.text}
                  </p>
                ))
              ) : (
                <p style={{ color: "gray" }}>No comments yet.</p>
              )}
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default MyTask;
