import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

function AdminDashboard() {
  const navigate = useNavigate();
  const [applications, setApplications] = useState([]);

  useEffect(() => {
    const fetchApplications = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await axios.get(
          "http://127.0.0.1:8000/applications",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setApplications(response.data);

      } catch (error) {
        console.log(error);
      }
    };

    fetchApplications();
  }, []);

  return (
    <div className="container">
      <h1>Admin Dashboard</h1>
      <p>Total Applications: {applications.length}</p>

      <div className="applications-list">
        {applications.length === 0 ? (
          <p>No applications yet.</p>
        ) : (
          applications.map(app => (
            <div key={app.id} className="application-card">
              <h3>{app.studentName}</h3>
              <p>Parent: {app.parentName}</p>
              <p>Class: {app.classLevel}</p>
              <p>Submitted: {app.submittedAt}</p>

              <button
                className="delete-btn"
                onClick={() => handleDelete(app.id)}
              >
                Delete
              </button>
            </div>
          ))
        )}
      </div>

      <button onClick={handleLogout} className="admin-btn">
        Logout
      </button>
    </div>
  );
}

export default AdminDashboard;
