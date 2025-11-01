import React, { useState } from "react";
import { Link } from "react-router-dom"


const Navbar=()=>{

    return (
        <div className="navbar-container">
            <div className="navbar-content">
                <div>
                    <h1>Task Flow</h1>

                </div>
               
                
                <div>
                    <button className="login"><Link to="/login">Login</Link></button>
                    <button className="signup"><Link to="/signup">Signup</Link></button>
                </div>

            </div>
           

        </div>

    )
}
 export default Navbar