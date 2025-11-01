import React from "react";
import { Link } from "react-router-dom";


const CTA = () => {
  return (
    <section className="cta">
      <h2>Start your productivity journey today!</h2>
      <p>Organize tasks, collaborate with your team, and achieve more.</p>
      <button className="cta-btn"><Link to="/signup">Get Started</Link></button>
    </section>
  );
};

export default CTA;
