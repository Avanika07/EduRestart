function CourseCard({ course, saved, onSave }) {

  return (

    <div className="course-card">

      <span className="course-category">
        {course.category}
      </span>

      <h3>{course.title}</h3>

      <p>{course.description}</p>

      <p>
        <b>Level:</b> {course.level}
      </p>

      <p>
        <b>Duration:</b> {course.duration}
      </p>

      <div className="skills">

        {course.skills?.map((skill, index) => (

          <span key={index}>
            {skill}
          </span>

        ))}

      </div>

      <button
        className="save-btn"
        onClick={() => onSave(course)}
      >
        {saved ? "Remove Saved" : "Save Course"}
      </button>

    </div>

  );
}

export default CourseCard;