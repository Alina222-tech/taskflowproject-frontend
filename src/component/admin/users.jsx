import axios from "axios";
import React, { useEffect, useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const User = () => {
  const [users, setUsers] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const token = localStorage.getItem("token");

  const allUsers = async () => {
    try {
      const response = await axios.get("https://taskflowproject-backend.vercel.app/admin/users", {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (response.data.success) setUsers(response.data.users);
    } catch (error) {
      toast.error("Failed to fetch users!");
    }
  };

  const deleteUser = async (id) => {
    try {
      await axios.delete(`https://taskflowproject-backend.vercel.app/admin/delete-user/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      toast.success("User deleted successfully!");
      allUsers();
    } catch {
      toast.error("Failed to delete user!");
    }
  };

  const createLeader = async (e) => {
    e.preventDefault();
    try {
      await axios.post(
        "https://taskflowproject-backend.vercel.app/admin/create-leader",
        { name, email, password },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      toast.success("Team Leader created successfully!");
      setShowForm(false);
      setName("");
      setEmail("");
      setPassword("");
      allUsers();
    } catch {
      toast.error("Failed to create team leader!");
    }
  };

  useEffect(() => {
    allUsers();
  }, []);

  return (
    <div className="user-container">
      {/* Header */}
      <div className="user-header">
        <h1>All Users</h1>
        <button className="create-btn" onClick={() => setShowForm(true)}>
          + Create Team Leader
        </button>
      </div>

      {/* Create Form Popup */}
      {showForm && (
        <div className="popup-overlay">
          <div className="popup-form">
            <h2>Create Team Leader</h2>
            <form onSubmit={createLeader}>
              <div className="form-group">
                <label>Name:</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter name"
                  required
                />
              </div>
              <div className="form-group">
                <label>Email:</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter email"
                  required
                />
              </div>
              <div className="form-group">
                <label>Password:</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password"
                  required
                />
              </div>

              <div className="popup-buttons">
                <button type="submit" className="submit-btn">
                  Submit
                </button>
                <button
                  type="button"
                  className="cancel-btn"
                  onClick={() => setShowForm(false)}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Table */}
      <div className="user-table-container">
        <table className="user-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {users.length > 0 ? (
              users.map((user, index) => (
                <tr key={user._id || index}>
                  <td>{index + 1}</td>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>{user.role}</td>
                  <td>
                    <button
                      className="delete-btn"
                      onClick={() => deleteUser(user._id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5">No users found</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <ToastContainer position="top-right" autoClose={3000} />
    </div>
  );
};

export default User;
