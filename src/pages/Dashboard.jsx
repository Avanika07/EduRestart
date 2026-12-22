import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

const API = "http://localhost:3000";

function Dashboard() {

  const navigate = useNavigate();

  const [student, setStudent] = useState(null);
  const [assessment, setAssessment] = useState(null);

  const [totalCourses, setTotalCourses] = useState(0);
  const [savedCount, setSavedCount] = useState(0);

  const [loading, setLoading] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Check login and fetch dashboard details
  useEffect(() => {

    const storedStudent =
      sessionStorage.getItem("loggedInStudent");

    // If student is not logged in
    if (!storedStudent) {
      setIsLoggedIn(false);
      setLoading(false);
      return;
    }

    let loggedInStudent;

    try {

      loggedInStudent = JSON.parse(storedStudent);

    } catch (error) {

      sessionStorage.removeItem("loggedInStudent");
      setIsLoggedIn(false);
      setLoading(false);
      return;

    }

    // Validate student details
    if (!loggedInStudent?.id) {

      sessionStorage.removeItem("loggedInStudent");
      setIsLoggedIn(false);
      setLoading(false);
      return;

    }

    setStudent(loggedInStudent);
    setIsLoggedIn(true);

    // Fetch dashboard data
    const fetchDashboard = async () => {

      try {

        const [
          assessmentResponse,
          courseResponse,
          savedResponse
        ] = await Promise.all([

          axios.get(`${API}/assessments`, {
            params: {
              studentId: loggedInStudent.id
            }
          }),

          axios.get(`${API}/courses`),

          axios.get(`${API}/savedCourses`, {
            params: {
              studentId: loggedInStudent.id
            }
          })

        ]);

        // Assessment details
        setAssessment(
          assessmentResponse.data.length > 0
            ? assessmentResponse.data[0]
            : null
        );

        // Total available courses
        setTotalCourses(courseResponse.data.length);

        // Total saved courses
        setSavedCount(savedResponse.data.length);

      } catch (error) {

        console.error("Dashboard error:", error);
        alert("Unable to load dashboard details.");

      } finally {

        setLoading(false);

      }

    };

    fetchDashboard();

  }, []);


  // Logout
  const handleLogout = () => {

    sessionStorage.removeItem("loggedInStudent");

    setStudent(null);
    setIsLoggedIn(false);

    navigate("/login", { replace: true });

  };


  // Loading screen
  if (loading) {

    return (

      <div className="container mt-5 text-center">
        <h5>Loading dashboard...</h5>
      </div>

    );

  }


  // Login required message
  if (!isLoggedIn || !student) {

    return (

      <div className="container mt-5 mb-5">

        <div
          className="card shadow p-5 mx-auto text-center"
          style={{ maxWidth: "550px" }}
        >

          <h2 className="mb-4">
            Student Dashboard
          </h2>

          <h5 className="text-danger">
            Login Required!
          </h5>

          <p className="text-muted mt-3">
            Please log in to your account to access your
            dashboard. You can view your profile details,
            assessment results, recommended courses and
            saved courses after logging in.
          </p>

          <button
            className="btn btn-primary mt-3"
            onClick={() => navigate("/login")}
          >
            Login Now
          </button>

        </div>

      </div>

    );

  }


  // Dashboard for logged-in student
  return (

    <div className="container mt-5 mb-5">

      <div className="d-flex justify-content-between align-items-center mb-4">

        <h2>Student Dashboard</h2>

        <button
          className="btn btn-danger"
          onClick={handleLogout}
        >
          Logout
        </button>

      </div>


      {/* Student Profile */}
      <div className="card shadow p-4 mb-4">

        <h4>Welcome, {student.fullName}!</h4>

        <p className="mb-1">
          <strong>Email:</strong> {student.email}
        </p>

        <p className="mb-1">
          <strong>Mobile:</strong> {student.mobile || "Not provided"}
        </p>

        <p className="mb-1">
          <strong>Education:</strong> {student.education || "Not provided"}
        </p>

      </div>


      {/* Dashboard Cards */}
      <div className="row g-4 mb-4">

        {/* Total Courses */}
        <div className="col-md-4">

          <div className="card shadow p-4 text-center h-100">

            <h5>Total Courses</h5>

            <h2 className="text-primary">
              {totalCourses}
            </h2>

            <Link
              to="/courses"
              className="btn btn-outline-primary"
            >
              Explore Courses
            </Link>

          </div>

        </div>


        {/* Saved Courses */}
        <div className="col-md-4">

          <div className="card shadow p-4 text-center h-100">

            <h5>Saved Courses</h5>

            <h2 className="text-success">
              {savedCount}
            </h2>

            <Link
              to="/saved"
              className="btn btn-outline-success"
            >
              View Saved Courses
            </Link>

          </div>

        </div>


        {/* Assessment */}
        <div className="col-md-4">

          <div className="card shadow p-4 text-center h-100">

            <h5>Assessment</h5>

            <h2 className="text-info">
              {assessment ? "Completed" : "Pending"}
            </h2>

            <Link
              to="/assessment"
              className="btn btn-outline-info"
            >
              {assessment ? "Update Assessment" : "Take Assessment"}
            </Link>

          </div>

        </div>

      </div>


      {/* Assessment Details */}
      <div className="card shadow p-4">

        <h4 className="mb-3">
          My Assessment Details
        </h4>

        {assessment ? (

          <div>

            <p>
              <strong>Education Level:</strong>{" "}
              {assessment.educationLevel}
            </p>

            <p>
              <strong>Interest:</strong>{" "}
              {assessment.interest}
            </p>

            <p>
              <strong>Career Goal:</strong>{" "}
              {assessment.careerGoal}
            </p>

            <p>
              <strong>Learning Mode:</strong>{" "}
              {assessment.learningMode}
            </p>

            <Link
              to="/recommendations"
              className="btn btn-primary"
            >
              View Recommendations
            </Link>

          </div>

        ) : (

          <div>

            <p>
              You have not completed your assessment yet.
            </p>

            <Link
              to="/assessment"
              className="btn btn-primary"
            >
              Complete Assessment
            </Link>

          </div>

        )}

      </div>

    </div>

  );

}

export default Dashboard;
