import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const API = "http://localhost:3000";

function Assessment() {

  const navigate = useNavigate();

  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const [form, setForm] = useState({
    educationLevel: "",
    interest: "",
    careerGoal: "",
    learningMode: ""
  });

  // Check student login and fetch assessment
  useEffect(() => {

    const storedStudent =
      sessionStorage.getItem("loggedInStudent");

    // If student is not logged in
    if (!storedStudent) {
      setIsLoggedIn(false);
      setFetching(false);
      return;
    }

    let loggedInStudent;

    try {

      loggedInStudent = JSON.parse(storedStudent);

    } catch (error) {

      sessionStorage.removeItem("loggedInStudent");
      setIsLoggedIn(false);
      setFetching(false);
      return;

    }

    // Validate student details
    if (!loggedInStudent?.id) {

      sessionStorage.removeItem("loggedInStudent");
      setIsLoggedIn(false);
      setFetching(false);
      return;

    }

    setStudent(loggedInStudent);
    setIsLoggedIn(true);

    // Fetch existing assessment
    const fetchAssessment = async () => {

      try {

        const response = await axios.get(
          `${API}/assessments`,
          {
            params: {
              studentId: loggedInStudent.id
            }
          }
        );

        if (response.data.length > 0) {

          const assessment = response.data[0];

          setForm({
            educationLevel: assessment.educationLevel || "",
            interest: assessment.interest || "",
            careerGoal: assessment.careerGoal || "",
            learningMode: assessment.learningMode || ""
          });

        }

      } catch (error) {

        console.error("Assessment fetch error:", error);
        alert("Unable to load assessment.");

      } finally {

        setFetching(false);

      }

    };

    fetchAssessment();

  }, []);


  // Handle input changes
  const handleChange = (e) => {

    const { name, value } = e.target;

    setForm(prev => ({
      ...prev,
      [name]: value
    }));

  };


  // Submit assessment
  const handleSubmit = async (e) => {

    e.preventDefault();

    if (!student || !isLoggedIn) {
      return;
    }

    setLoading(true);

    try {

      const assessmentData = {
        studentId: student.id,
        ...form
      };

      // Check whether assessment already exists
      const response = await axios.get(
        `${API}/assessments`,
        {
          params: {
            studentId: student.id
          }
        }
      );

      if (response.data.length > 0) {

        // Update existing assessment
        await axios.patch(
          `${API}/assessments/${response.data[0].id}`,
          assessmentData
        );

      } else {

        // Create new assessment
        await axios.post(
          `${API}/assessments`,
          assessmentData
        );

      }

      alert("Assessment submitted successfully!");

      navigate("/recommendations");

    } catch (error) {

      console.error("Assessment submission error:", error);
      alert("Unable to submit assessment.");

    } finally {

      setLoading(false);

    }

  };


  // Loading screen
  if (fetching) {

    return (
      <div className="container mt-5 text-center">
        <h5>Loading assessment...</h5>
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
            Student Assessment
          </h2>

          <h5 className="text-danger">
            Login Required!
          </h5>

          <p className="text-muted mt-3">
            Please log in to your account before submitting
            the assessment. Login is required to save your
            assessment details and provide personalized
            course recommendations.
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


  // Assessment form for logged-in students
  return (

    <div className="container mt-5 mb-5">

      <div
        className="card shadow p-4 mx-auto"
        style={{ maxWidth: "600px" }}
      >

        <h2 className="text-center mb-4">
          Student Assessment
        </h2>

        <h5>
          Welcome, {student.fullName}
        </h5>

        <p className="text-muted">
          Complete this assessment to receive personalized
          course recommendations.
        </p>

        <form onSubmit={handleSubmit}>

          {/* Education Level */}
          <div className="mb-3">

            <label className="form-label">
              Education Level
            </label>

            <select
              className="form-select"
              name="educationLevel"
              value={form.educationLevel}
              onChange={handleChange}
              required
            >

              <option value="">Select Education</option>
              <option value="10th">10th</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Diploma">Diploma</option>
              <option value="Undergraduate">Undergraduate</option>
              <option value="Graduate">Graduate</option>
              <option value="Postgraduate">Postgraduate</option>

            </select>

          </div>


          {/* Interest */}
          <div className="mb-3">

            <label className="form-label">
              Interest
            </label>

            <select
              className="form-select"
              name="interest"
              value={form.interest}
              onChange={handleChange}
              required
            >

              <option value="">Select Interest</option>
              <option value="Programming">Programming</option>
              <option value="Web Development">Web Development</option>
              <option value="Data Science">Data Science</option>
              <option value="Design">Design</option>
              <option value="Business">Business</option>

            </select>

          </div>


          {/* Career Goal */}
          <div className="mb-3">

            <label className="form-label">
              Career Goal
            </label>

            <select
              className="form-select"
              name="careerGoal"
              value={form.careerGoal}
              onChange={handleChange}
              required
            >

              <option value="">Select Career Goal</option>
              <option value="Software Developer">
                Software Developer
              </option>
              <option value="Data Analyst">
                Data Analyst
              </option>
              <option value="Web Developer">
                Web Developer
              </option>
              <option value="UI UX Designer">
                UI UX Designer
              </option>
              <option value="Entrepreneur">
                Entrepreneur
              </option>
              <option value="Other">Other</option>

            </select>

          </div>


          {/* Learning Mode */}
          <div className="mb-4">

            <label className="form-label">
              Learning Mode
            </label>

            <select
              className="form-select"
              name="learningMode"
              value={form.learningMode}
              onChange={handleChange}
              required
            >

              <option value="">Select Learning Mode</option>
              <option value="Online">Online</option>
              <option value="Offline">Offline</option>
              <option value="Hybrid">Hybrid</option>

            </select>

          </div>


          {/* Submit Button */}
          <button
            type="submit"
            className="btn btn-primary w-100"
            disabled={loading}
          >

            {loading
              ? "Submitting..."
              : "Submit Assessment"}

          </button>

        </form>

      </div>

    </div>

  );

}

export default Assessment;
