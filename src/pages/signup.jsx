import React, { useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import axios from "axios";
import {Link, useNavigate} from "react-router-dom"

const Signup = () => {
  const navigate=useNavigate()
  const [data, setdata] = useState({
    name: "",
    email: "",
    password: "",
    role: "",
  });

  const inputHandler = (e) => {
    const { name, value } = e.target;
    setdata({
      ...data,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post("https://taskflowproject-backend.vercel.app/user/register", data);
      if (response.status === 200 || response.status === 201) {
        toast.success("Signup successful!");
        setdata({
          name: "",
          email: "",
          password: "",
          role: "",
        });
      }
      navigate("/login")
    } catch (err) {
      if (err?.response?.data?.message) {
        toast.error(err.response.data.message);
      } else {
        toast.error("Something went wrong.");
      }
    }
  };

  return (
    <div className="signup-form">
      <div className="signup-container">
        <h1>Create Your Account</h1>

        <form onSubmit={handleSubmit}>
          <label>Name:</label>
          <div className="signup-input">
            <input
              type="text"
              name="name"
              placeholder="Enter your name"
              value={data.name}
              onChange={inputHandler}
              required className="input"
            />
          </div>

          <label>Email:</label>
          <div className="signup-input">
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={data.email}
              onChange={inputHandler}
              required className="input"
            />
          </div>

          <label>Password:</label>
          <div className="signup-input">
            <input
              type="password"
              name="password"
              placeholder="Enter your password"
              value={data.password}
              onChange={inputHandler}
              required className="input"
            />
          </div>

          <label>Role:</label>
          <div className="signup-input">
            <label>
              <input
                type="radio"
                name="role"
                value="Admin"
                checked={data.role === "Admin"}
                onChange={inputHandler}
              />
              Admin
            </label><br/><br />
            <label>
              <input
                type="radio"
                name="role"
                value="Team Leader"
                checked={data.role === "Team Leader"}
                onChange={inputHandler}
              />
              Team Leader
            </label><br/><br />
            <label>
              <input
                type="radio"
                name="role"
                value="Team Member"
                checked={data.role === "Team Member"}
                onChange={inputHandler}
              />
              Team Member
            </label><br/><br />
          </div>

          <button type="submit">Signup</button>
          <p>Already Have an Account?<Link to="/login" className="link">Login</Link></p>
        </form>
      </div>
      <ToastContainer position="top-right" autoClose={3000} newestOnTop={true}
  closeOnClick
  pauseOnHover
  draggable
  theme="colored"
  style={{ zIndex: 9999 }} />
    </div>
  );
};

export default Signup;
