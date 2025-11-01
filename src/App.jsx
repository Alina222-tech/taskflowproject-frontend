import { useState } from 'react'
import {BrowserRouter as Router, Routes , Route} from "react-router-dom"

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import './App.css'
import Signup from './pages/signup'
import Login from './pages/login'
import User from './pages/userdashboard'
import Admin from './pages/Admin'
import Leader from './pages/TLdashboard'
import Home from './pages/home';

function App() {


  return (
    <>
    <Router>
      <Routes>
       
        <Route path="/signup" element={<Signup />} />
         <Route path="/login" element={<Login />} />
          <Route path="/" element={<Home />} />
         <Route path="/user-dashboard/*" element={<User />} />
         <Route path="/admin-dashboard/*" element={<Admin />} />
         <Route path="/TeamLeader-dashboard/*" element={<Leader />} />
       
      </Routes>
    </Router>
     <ToastContainer position="top-right" autoClose={3000}   closeOnClick
  pauseOnHover
  draggable
  theme="colored"
  style={{ zIndex: 9999 }}/>
    </>

  )
}

export default App
