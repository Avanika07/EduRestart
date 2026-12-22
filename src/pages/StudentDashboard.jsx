
import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

function StudentDashboard() {
  const location = useLocation();
  const navigate = useNavigate();

  const student = location.state?.student;

  if (!student) {
    return (
      <div className="dashboard-container">
        <h2>Please login to view your dashboard.</h2>
        <button onClick={() => navigate("/login")}>
          Go to Login
        </button>
      </div>
    );
  }

  return (
    <div className="dashboard-container">

      <div className="dashboard-header">
        <h1>Student Dashboard</h1>
        <p>Welcome back, {student.fullName}!</p>
      </div>

      <div className="student-profile">

        <h2>Student Information</h2>

        <div className="student-details">
          <p><strong>Name:</strong> {student.fullName}</p>
          <p><strong>Email:</strong> {student.email}</p>
          <p><strong>Age:</strong> {student.age}</p>
          <p><strong>Gender:</strong> {student.gender}</p>
          <p><strong>Mobile:</strong> {student.mobile}</p>
          <p><strong>Education:</strong> {student.education}</p>
        </div>

        <button
          className="dashboard-btn"
          onClick={() => navigate("/courses")}
        >
          Explore Courses
        </button>

        <button
          className="logout-btn"
          onClick={() => navigate("/login", { replace: true })}
        >
          Logout
        </button>

      </div>

    </div>
  );
}

export default StudentDashboard;
