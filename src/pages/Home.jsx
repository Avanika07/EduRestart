
import React from "react";
import { useNavigate } from "react-router-dom";
import heroImage from "../assets/hero-education.png";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="home">

      {/* Hero Section */}
      <section className="hero-section">

        <div className="hero-content">

          <h1>
            Restart Your Education.
            <span> Rebuild Your Future.</span>
          </h1>

          <p>
            EduRestart helps students discover courses,
            explore scholarships and receive personalized
            educational recommendations.
          </p>

          <div className="hero-buttons">

            <button
              className="primary-btn"
              onClick={() => navigate("/register")}
            >
              Get Started <span>→</span>
            </button>

            <button
              className="secondary-btn"
              onClick={() => navigate("/courses")}
            >
              Explore Courses
            </button>

          </div>

        </div>

        {/* Right Side Image */}
        <div className="hero-image">
          <img
            src={heroImage}
            alt="Students learning and exploring educational opportunities"
          />
        </div>

      </section>

      <section className="features">

        <h2>Our Features</h2>

        <div className="feature-grid">

          <div className="feature-card">
            <h3>Student Registration</h3>
            <p>Create your student profile.</p>
          </div>

          <div className="feature-card">
            <h3>Education Assessment</h3>
            <p>Discover your educational interests.</p>
          </div>

          <div className="feature-card">
            <h3>Course Recommendations</h3>
            <p>Find courses matching your interests.</p>
          </div>

          <div className="feature-card">
            <h3>Scholarships</h3>
            <p>Explore scholarship opportunities.</p>
          </div>

          <div className="feature-card">
            <h3>Student Dashboard</h3>
            <p>Track your educational journey.</p>
          </div>

          <div className="feature-card">
            <h3>Saved Courses</h3>
            <p>Save courses for later.</p>
          </div>

        </div>

      </section>

    </div>
  );
}

export default Home;
