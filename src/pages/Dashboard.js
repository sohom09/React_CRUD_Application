import React from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("user"); // remove stored user/token
    navigate("/login");
  };

  return (
    <div className="dashboard-page">
      <div className="dashboard-card">
        <h1>🎉 Welcome!</h1>
        <p>You have successfully logged in to the Student Management System.</p>

        <div className="dashboard-actions">
          <Link to="/students" className="btn">
            📚 View Students
          </Link>
          <Link to="/add-student" className="btn">
            ➕ Add Student
          </Link>
          <button onClick={handleLogout} className="btn logout-btn">
            🚪 Logout
          </button>
        </div>
      </div>
    </div>
  );
}
