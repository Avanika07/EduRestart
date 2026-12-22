import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Recommendations() {

  const navigate = useNavigate();

  const [student, setStudent] = useState(null);
  const [courses, setCourses] = useState([]);
  const [recommendedCourses, setRecommendedCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  // Fetch student, assessment and courses
  useEffect(() => {

    const loadData = async () => {

      const storedStudent = sessionStorage.getItem("loggedInStudent");

      if (!storedStudent) {
        navigate("/login", { replace: true });
        return;
      }

      try {

        const loggedInStudent = JSON.parse(storedStudent);
        setStudent(loggedInStudent);

        // Fetch student's assessment
        const assessmentResponse = await axios.get(
          `http://localhost:3000/assessments?studentId=${encodeURIComponent(loggedInStudent.id)}`
        );

        // Fetch all courses
        const courseResponse = await axios.get(
          "http://localhost:3000/courses"
        );

        setCourses(courseResponse.data);

        if (assessmentResponse.data.length === 0) {
          setMessage("Please complete your assessment first.");
          return;
        }

        // Get student's interest
        const interest = assessmentResponse.data[0].interest;

        // Filter courses based on interest
        const filteredCourses = courseResponse.data.filter(
          (course) =>
            course.category?.trim().toLowerCase() ===
            interest?.trim().toLowerCase()
        );

        setRecommendedCourses(filteredCourses);

        if (filteredCourses.length === 0) {
          setMessage("No matching courses found for your interest.");
        }

      } catch (error) {

        console.error("Recommendations Error:", error);
        setMessage("Unable to load recommendations.");

      } finally {

        setLoading(false);

      }

    };

    loadData();

  }, [navigate]);

  // Save course
  const saveCourse = async (course) => {

    try {

      if (!student) return;

      const response = await axios.get(
        `http://localhost:3000/savedCourses?studentId=${encodeURIComponent(student.id)}&courseId=${encodeURIComponent(course.id)}`
      );

      if (response.data.length > 0) {
        alert("Course already saved!");
        return;
      }

      await axios.post("http://localhost:3000/savedCourses", {

        studentId: student.id,
        courseId: course.id,
        title: course.title,
        category: course.category,
        level: course.level,
        duration: course.duration

      });

      alert("Course saved successfully!");

    } catch (error) {

      console.error("Save Course Error:", error);
      alert("Unable to save course.");

    }

  };

  if (loading) {
    return <h3 className="text-center mt-5">Loading recommendations...</h3>;
  }

  if (!student) {
    return null;
  }

  return (

    <div className="container mt-4">

      <h2>Recommended Courses</h2>

      <p>Welcome, {student.fullName}!</p>

      {message && (
        <div className="alert alert-info">
          {message}
        </div>
      )}

      <div className="row">

        {recommendedCourses.length > 0 ? (

          recommendedCourses.map((course) => (

            <div className="col-md-4 mb-3" key={course.id}>

              <div className="card p-3 h-100 shadow-sm">

                <h5>{course.title}</h5>

                <p>
                  <strong>Category:</strong> {course.category}
                </p>

                <p>
                  <strong>Level:</strong> {course.level}
                </p>

                <p>
                  <strong>Duration:</strong> {course.duration}
                </p>

                <button
                  className="btn btn-primary"
                  onClick={() => saveCourse(course)}
                >
                  Save Course
                </button>

              </div>

            </div>

          ))

        ) : (

          !message && <p>No matching courses found.</p>

        )}

      </div>

      <button
        className="btn btn-success mt-3"
        onClick={() => navigate("/dashboard")}
      >
        Go to Dashboard
      </button>

    </div>

  );

}

export default Recommendations;
