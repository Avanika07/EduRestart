import { useEffect, useState } from "react";
import axios from "axios";
import CourseCard from "../components/CourseCard";

function Courses({ student }) {

  const [courses, setCourses] = useState([]);
  const [savedCourses, setSavedCourses] = useState([]);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [level, setLevel] = useState("All");

  useEffect(() => {

    axios.get("http://localhost:3000/courses")
      .then(res => setCourses(res.data))
      .catch(err => console.log(err));

  }, []);

  useEffect(() => {

    if (!student) {
      setSavedCourses([]);
      return;
    }

    axios.get(
      `http://localhost:3000/savedCourses?studentId=${student.id}`
    )
      .then(res => setSavedCourses(res.data))
      .catch(err => console.log(err));

  }, [student]);

  const toggleSave = async (course) => {

    if (!student) {
      alert("Please register first!");
      return;
    }

    try {

      const existing = savedCourses.find(
        item => String(item.courseId) === String(course.id)
      );

      if (existing) {

        await axios.delete(
          `http://localhost:3000/savedCourses/${existing.id}`
        );

        setSavedCourses(prev =>
          prev.filter(item => item.id !== existing.id)
        );

      } else {

        const response = await axios.post(
          "http://localhost:3000/savedCourses",
          {
            studentId: student.id,
            courseId: course.id
          }
        );

        setSavedCourses(prev => [
          ...prev,
          response.data
        ]);

      }

    } catch (error) {
      console.log(error);
      alert("Unable to save course!");
    }
  };

  const filteredCourses = courses.filter(course => {

    const matchSearch = course.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchCategory =
      category === "All" ||
      course.category === category;

    const matchLevel =
      level === "All" ||
      course.level === level;

    return matchSearch && matchCategory && matchLevel;

  });

  return (

    <section className="page-container">

      <h2>Explore Courses</h2>

      <div className="filters">

        <input
          type="text"
          placeholder="Search courses..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />

        <select
          value={category}
          onChange={e => setCategory(e.target.value)}
        >
          <option value="All">All Categories</option>
          <option value="Programming">Programming</option>
          <option value="Data Science">Data Science</option>
          <option value="Web Development">Web Development</option>
          <option value="Design">Design</option>
        </select>

        <select
          value={level}
          onChange={e => setLevel(e.target.value)}
        >
          <option value="All">All Levels</option>
          <option value="Beginner">Beginner</option>
          <option value="Intermediate">Intermediate</option>
          <option value="Advanced">Advanced</option>
        </select>

      </div>

      <div className="course-grid">

        {filteredCourses.length > 0 ? (

          filteredCourses.map(course => (

            <CourseCard
              key={course.id}
              course={course}
              saved={savedCourses.some(
                item => String(item.courseId) === String(course.id)
              )}
              onSave={toggleSave}
            />

          ))

        ) : (

          <p>No courses found.</p>

        )}

      </div>

    </section>

  );

}

export default Courses;