import React, { useState } from "react";
import "../styles/global.css";

function Admissions() {
  const [studentName, setStudentName] = useState("");
  const [parentName, setParentName] = useState("");
  const [classLevel, setClassLevel] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Application submitted for ${studentName} (${classLevel})`);
    setStudentName("");
    setParentName("");
    setClassLevel("");
    // Later: Connect to backend API
  };

  return (
    <main className="admissions-page">
      {/* Header */}
      <section className="admissions-header">
        <h2>Admissions</h2>
        <p>
          Welcome! Please read the instructions below before applying. Ore‑ofe Oluwa
          Schools offers quality education for Nursery, Primary, and College levels.
        </p>
      </section>

      {/* Requirements */}
      <section className="admissions-requirements">
        <h3>Admission Requirements</h3>
        <ul>
          <li>Completed registration form</li>
          <li>Birth certificate of student</li>
          <li>Passport photographs</li>
          <li>Previous school records (if applicable)</li>
        </ul>
      </section>

      {/* Application Form */}
      <section className="admissions-form">
        <h3>Submit Application</h3>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Student Name"
            value={studentName}
            onChange={(e) => setStudentName(e.target.value)}
            required
          />
          <input
            type="text"
            placeholder="Parent/Guardian Name"
            value={parentName}
            onChange={(e) => setParentName(e.target.value)}
            required
          />
          <input
            type="text"
            placeholder="Class Level (Nursery/Primary/College)"
            value={classLevel}
            onChange={(e) => setClassLevel(e.target.value)}
            required
          />
          <button type="submit" className="cta-btn">Submit Application</button>
        </form>
      </section>
    </main>
  );
}

export default Admissions;
