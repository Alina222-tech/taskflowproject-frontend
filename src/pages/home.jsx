import React from "react";
import Navbar from "../component/home/navbar";
import Footer from "../component/home/footer";
import Header from "../component/home/header";
import Features from "../component/home/features";
import About from "../component/home/about";
import CTA from "../component/home/call";

const Home=()=>{
    return(
        <div>
            <Navbar />
            <Header />
<Features />

<About />
<CTA />
            <Footer />
        
        </div>
    )
}


export default Home