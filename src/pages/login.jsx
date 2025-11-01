import React, { useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import {useNavigate , Link} from "react-router-dom"
import axios from "axios";



const Login=()=>{
const navigate= useNavigate()
    const [data,setdata]=useState({
        email:"",
        password:""
    })
    const inputHandle=(e)=>{
        const {name,value}=e.target
        setdata({
            ...data,
            [name]:value
        })

    }


    const handleSubmit=async(e)=>{
        e.preventDefault()
        try{
            const response=await axios.post("https://taskflowproject-backend.vercel.app/user/login",data)
            localStorage.setItem("token",response.data.token)
            localStorage.setItem("role",response.data.role)
              toast.success("Login successful!");
              setdata({
                email:"",
                password:""
              })
            if(response.data.role==="Admin")
            {
                navigate("/admin-dashboard")
            }
             else if(response.data.role==="Team Leader")
            {
                navigate("/TeamLeader-dashboard")
            }
             else
            {
                navigate("/user-dashboard")
            }


        }
        catch(err){
            if(err?.response?.data?.message){
                toast.error(err.response.data.message)
            }

        
        else{
            toast.error("something went wrong.")
        }

    }
}
    return(
        <div className="login-form">
            <div className="login-container">
                <h1>LOGIN</h1>
                <form onSubmit={handleSubmit}>
                    <label>Email:</label>
                    <div className="login-input">
                        <input type="email" name="email" placeholder="Enter your Email" value={data.email} onChange={inputHandle} className="input"/>

                    </div>
                     <label>Password:</label>
                    <div className="login-input">
                        <input type="password" name="password" placeholder="Enter Your password" value={data.password} onChange={inputHandle} className="input"/>
                    </div>
                    <button>Login</button>
                    <p>Don't Have an Account? <Link to="/signup" className="link">Signup</Link></p>
                </form>

            </div>
            <ToastContainer position="top-right" autoClose={3000} />
           
        </div>
    )
}

export default Login