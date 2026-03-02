import React from "react";
import "../styles/global.css";

function Home() {
  return (
    <main>
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Welcome to Ore‑ofe Oluwa Schools</h1>
          <p>Quality education for Nursery, Primary, and College students.</p>
          <a href="/admissions" className="cta-btn">Apply Now</a>
        </div>
      </section>

      {/* Our Schools */}
      <section className="our-schools">
        <h2>Our Schools</h2>
        <div className="schools-grid">
          <div className="school-card">
            <img src="/images/nursery.jpg" alt="Nursery/Primary" />
            <h3>Nursery & Primary</h3>
            <p>Foundational education fostering growth and curiosity.</p>
          </div>
          <div className="school-card">
            <img src="/images/college.jpg" alt="College" />
            <h3>College</h3>
            <p>Advanced programs to prepare students for higher education.</p>
          </div>
        </div>
      </section>

      {/* Facilities */}
      <section className="facilities">
        <h2>Our Facilities</h2>
        <div className="facilities-grid">
          <div className="facility-card">
            <h3>Science Lab</h3>
          </div>
          <div className="facility-card">
            <h3>Computer Lab</h3>
          </div>
          <div className="facility-card">
            <h3>Sports Ground</h3>
          </div>
          <div className="facility-card">
            <h3>Library</h3>
          </div>
        </div>
      </section>

      {/* Recent Activities */}
      <section className="activities">
        <h2>Recent Activities</h2>
        <div className="activities-grid">
          <div className="activity-card">
            <h4>Valedictory Service 2025</h4>
          </div>
          <div className="activity-card">
            <h4>Sports Day</h4>
          </div>
          <div className="activity-card">
            <h4>Choir Performance</h4>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Home;
