import React from "react";
import "../styles/global.css";

function About() {
  return (
    <main className="about-page">
      {/* Mission & Vision */}
      <section className="mission-vision">
        <h2>Our Mission & Vision</h2>
        <p>
          At Ore‑ofe Oluwa Schools, we are committed to providing quality education
          that nurtures creativity, discipline, and academic excellence. Our vision
          is to develop responsible, knowledgeable, and confident students ready
          to thrive in the global community.
        </p>
      </section>

      {/* Values */}
      <section className="values">
        <h2>Our Core Values</h2>
        <div className="values-grid">
          <div className="value-card">Respect</div>
          <div className="value-card">Integrity</div>
          <div className="value-card">Discipline</div>
          <div className="value-card">Excellence</div>
        </div>
      </section>

      {/* Admin Team */}
      <section className="admin-team">
        <h2>Meet Our Team</h2>
        <div className="team-grid">
          <div className="team-card">
            <img src="/images/proprietress.jpg" alt="Proprietress" />
            <h3>Dr (Mrs) T. M. Ajanlekoko</h3>
            <p>Proprietress</p>
          </div>
          <div className="team-card">
            <img src="/images/admin.jpg" alt="Administrator" />
            <h3>Mr Femi Ajanlekoko</h3>
            <p>Administrator</p>
          </div>
          <div className="team-card">
            <img src="/images/principal.jpg" alt="Principal" />
            <h3>Mr Akinloye Olalere</h3>
            <p>Principal</p>
          </div>
        </div>
      </section>
    </main>
  );
}

export default About;
