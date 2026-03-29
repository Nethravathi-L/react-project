import { useState } from "react";

export default function Hero() {
  const [open, setOpen] = useState(false);

  return (
    <div className="hero-container">

      {/* NAVBAR */}
      <nav className="navbar">

        <div className="logo">
          <span className="logo-orange">e</span>
          <span className="logo-blue">Gov</span>
          <p className="foundation">FOUNDATION</p>
        </div>

        {/* MENU */}
        <ul className={`nav-links ${open ? "show" : ""}`}>
          <li>About Us ▾</li>
          <li>Areas of work ▾</li>
          <li>Products & Solutions ▾</li>
          <li>Our Platform ▾</li>
          <li>Ecosystem ▾</li>
          <li>Resources ▾</li>
        </ul>

        {/* HAMBURGER */}
        <div className="nav-right">
          <div className="hamburger" onClick={() => setOpen(!open)}>
            ☰
          </div>
        </div>

      </nav>

      {/* HERO */}
      <section className="hero">
        <div className="hero-left">
          <h1>
            20 years of digital transformation <br />
            public service delivery <br />
            <span>It's possible.</span>
          </h1>

          <p>
            Catalysts. Ecosystem enablers. Problem Solvers...
          </p>

          <div className="hero-buttons">
            <button className="btn-primary">Our Approach</button>
            <button className="btn-outline">Our Impact</button>
          </div>
        </div>

        <div className="hero-right">
          <img src="image/Gemini_Generated_Image_ir1z2cir1z2cir1z-removebg-preview.png" alt="hero" />
        </div>
      </section>

    </div>
  );
}