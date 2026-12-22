import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

const API = "http://localhost:3000";

function SavedCourses() {

  const navigate = useNavigate();

  const [student, setStudent] = useState(null);
  const [savedCourses, setSavedCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Check login and fetch saved courses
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

    // Fetch saved courses
    const fetchSavedCourses = async () => {

      try {

        const [savedResponse, courseResponse] =
          await Promise.all([

            axios.get(`${API}/savedCourses`, {
              params: {
                studentId: loggedInStudent.id
              }
            }),

            axios.get(`${API}/courses`)

          ]);

        const saved = savedResponse.data;
        const courses = courseResponse.data;

        // Match saved course IDs with course IDs
        const updatedSavedCourses = saved.map(item => {

          const course = courses.find(
            c => String(c.id) === String(item.courseId)
          );

          return {
            ...item,
            course: course || {
              title: item.title || "Course details unavailable",
              category: item.category || "",
              level: item.level || "",
              duration: item.duration || ""
            }
          };

        });

        setSavedCourses(updatedSavedCourses);

      } catch (error) {

        console.error("Saved courses error:", error);
        alert("Unable to load saved courses.");

      } finally {

        setLoading(false);

      }

    };

    fetchSavedCourses();

  }, []);


  // Remove saved course
  const handleRemove = async (savedId) => {

    const confirmDelete = window.confirm(
      "Are you sure you want to remove this course?"
    );

    if (!confirmDelete) return;

    try {

      await axios.delete(
        `${API}/savedCourses/${savedId}`
      );

      setSavedCourses(prev =>
        prev.filter(item => item.id !== savedId)
      );

      alert("Course removed successfully!");

    } catch (error) {

      console.error("Remove course error:", error);
      alert("Unable to remove course.");

    }

  };


  // Loading screen
  if (loading) {

    return (

      <div className="container mt-5 text-center">
        <h5>Loading saved courses...</h5>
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
            My Saved Courses
          </h2>

          <h5 className="text-danger">
            Login Required!
          </h5>

          <p className="text-muted mt-3">
            Please log in to your account to view your saved
            courses. Your saved courses are available only
            after logging in.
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


  // Saved courses for logged-in student
  return (

    <div className="container mt-5 mb-5">

      <div className="d-flex justify-content-between align-items-center mb-4">

        <h2>My Saved Courses</h2>

        <Link
          to="/dashboard"
          className="btn btn-outline-primary"
        >
          Back to Dashboard
        </Link>

      </div>


      {savedCourses.length === 0 ? (

        <div className="card shadow p-5 text-center">

          <h4>No Saved Courses</h4>

          <p className="text-muted">
            You have not saved any courses yet.
          </p>

          <Link
            to="/courses"
            className="btn btn-primary"
          >
            Explore Courses
          </Link>

        </div>

      ) : (

        <div className="row g-4">

          {savedCourses.map(item => (

            <div className="col-md-4" key={item.id}>

              <div className="card shadow h-100">

                <div className="card-body">

                  <h5 className="card-title">
                    {item.course.title}
                  </h5>

                  <p>
                    <strong>Category:</strong>{" "}
                    {item.course.category || "Not specified"}
                  </p>

                  <p>
                    <strong>Level:</strong>{" "}
                    {item.course.level || "Not specified"}
                  </p>

                  <p>
                    <strong>Duration:</strong>{" "}
                    {item.course.duration || "Not specified"}
                  </p>

                  <button
                    className="btn btn-danger w-100"
                    onClick={() => handleRemove(item.id)}
                  >
                    Remove from Saved
                  </button>

                </div>

              </div>

            </div>

          ))}

        </div>

      )}

    </div>

  );

}

export default SavedCourses;
