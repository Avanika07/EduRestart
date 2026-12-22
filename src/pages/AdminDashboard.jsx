import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useSearchParams } from "react-router-dom";

const API = "http://localhost:3000";

function AdminDashboard() {
    const navigate = useNavigate();
    const [searchParams, setSearchParams] = useSearchParams();

    const activeTab = searchParams.get("tab") || "dashboard";

    const [admin, setAdmin] = useState(null);

    const [students, setStudents] = useState([]);
    const [courses, setCourses] = useState([]);
    const [assessments, setAssessments] = useState([]);
    const [scholarships, setScholarships] = useState([]);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Course form
    const [courseForm, setCourseForm] = useState({
        title: "",
        category: "",
        level: "",
        duration: "",
        description: ""
    });

    const [editingCourseId, setEditingCourseId] = useState(null);

    // Scholarship form
    const [scholarshipForm, setScholarshipForm] = useState({
        name: "",
        eligibility: "",
        benefit: "",
        website: ""
    });

    const [editingScholarshipId, setEditingScholarshipId] = useState(null);

    // Check admin login
    useEffect(() => {
        const storedUser = sessionStorage.getItem("loggedInStudent");

        if (!storedUser) {
            navigate("/login", { replace: true });
            return;
        }

        try {
            const loggedInUser = JSON.parse(storedUser);

            if ((loggedInUser.role || "student") !== "admin") {
                navigate("/dashboard", { replace: true });
                return;
            }

            setAdmin(loggedInUser);
        } catch (err) {
            sessionStorage.removeItem("loggedInStudent");
            navigate("/login", { replace: true });
        }
    }, [navigate]);

    // Fetch data after admin verification
    useEffect(() => {
        if (admin) {
            fetchAllData();
        }
    }, [admin]);

    const fetchAllData = async () => {
        try {
            setLoading(true);
            setError("");

            const [
                studentResponse,
                courseResponse,
                assessmentResponse,
                scholarshipResponse
            ] = await Promise.all([
                axios.get(`${API}/students`),
                axios.get(`${API}/courses`),
                axios.get(`${API}/assessments`),
                axios.get(`${API}/scholarships`)
            ]);

            setStudents(studentResponse.data);
            setCourses(courseResponse.data);
            setAssessments(assessmentResponse.data);
            setScholarships(scholarshipResponse.data);

        } catch (err) {
            console.error("Dashboard loading error:", err);
            setError(
                "Unable to load dashboard data. Please check whether JSON Server is running."
            );
        } finally {
            setLoading(false);
        }
    };

    // Change section from main Navbar
    const handleTabChange = (tab) => {
        setSearchParams({ tab });
    };

    // Logout
    const handleLogout = () => {
        sessionStorage.removeItem("loggedInStudent");
        navigate("/login", { replace: true });
    };

    // ---------------- STUDENT MANAGEMENT ----------------

    const handleDeleteStudent = async (id) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this student?"
        );

        if (!confirmed) return;

        try {
            await axios.delete(`${API}/students/${id}`);

            setStudents(prev =>
                prev.filter(student => String(student.id) !== String(id))
            );

            alert("Student deleted successfully!");
        } catch (err) {
            console.error(err);
            alert("Unable to delete student.");
        }
    };

    // ---------------- COURSE MANAGEMENT ----------------

    const handleCourseChange = (e) => {
        const { name, value } = e.target;

        setCourseForm(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const resetCourseForm = () => {
        setCourseForm({
            title: "",
            category: "",
            level: "",
            duration: "",
            description: ""
        });

        setEditingCourseId(null);
    };

    const handleCourseSubmit = async (e) => {
        e.preventDefault();

        const isValid = Object.values(courseForm).every(
            value => value.trim() !== ""
        );

        if (!isValid) {
            alert("Please fill all course fields.");
            return;
        }

        try {
            if (editingCourseId !== null) {
                await axios.patch(
                    `${API}/courses/${editingCourseId}`,
                    courseForm
                );

                alert("Course updated successfully!");
            } else {
                await axios.post(`${API}/courses`, courseForm);
                alert("Course added successfully!");
            }

            resetCourseForm();
            await fetchAllData();

        } catch (err) {
            console.error(err);
            alert("Unable to save course.");
        }
    };

    const handleEditCourse = (course) => {
        setCourseForm({
            title: course.title || "",
            category: course.category || "",
            level: course.level || "",
            duration: course.duration || "",
            description: course.description || ""
        });

        setEditingCourseId(course.id);
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const handleDeleteCourse = async (id) => {
        if (!window.confirm("Are you sure you want to delete this course?")) {
            return;
        }

        try {
            await axios.delete(`${API}/courses/${id}`);

            setCourses(prev =>
                prev.filter(course => String(course.id) !== String(id))
            );

            alert("Course deleted successfully!");
        } catch (err) {
            console.error(err);
            alert("Unable to delete course.");
        }
    };

    // ---------------- SCHOLARSHIP MANAGEMENT ----------------

    const handleScholarshipChange = (e) => {
        const { name, value } = e.target;

        setScholarshipForm(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const resetScholarshipForm = () => {
        setScholarshipForm({
            name: "",
            eligibility: "",
            benefit: "",
            website: ""
        });

        setEditingScholarshipId(null);
    };

    const handleScholarshipSubmit = async (e) => {
        e.preventDefault();

        const isValid = Object.values(scholarshipForm).every(
            value => value.trim() !== ""
        );

        if (!isValid) {
            alert("Please fill all scholarship fields.");
            return;
        }

        try {
            if (editingScholarshipId !== null) {
                await axios.patch(
                    `${API}/scholarships/${editingScholarshipId}`,
                    scholarshipForm
                );

                alert("Scholarship updated successfully!");
            } else {
                await axios.post(
                    `${API}/scholarships`,
                    scholarshipForm
                );

                alert("Scholarship added successfully!");
            }

            resetScholarshipForm();
            await fetchAllData();

        } catch (err) {
            console.error(err);
            alert("Unable to save scholarship.");
        }
    };

    const handleEditScholarship = (item) => {
        setScholarshipForm({
            name: item.name || "",
            eligibility: item.eligibility || "",
            benefit: item.benefit || "",
            website: item.website || ""
        });

        setEditingScholarshipId(item.id);
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const handleDeleteScholarship = async (id) => {
        if (
            !window.confirm(
                "Are you sure you want to delete this scholarship?"
            )
        ) {
            return;
        }

        try {
            await axios.delete(`${API}/scholarships/${id}`);

            setScholarships(prev =>
                prev.filter(item => String(item.id) !== String(id))
            );

            alert("Scholarship deleted successfully!");
        } catch (err) {
            console.error(err);
            alert("Unable to delete scholarship.");
        }
    };

    // Loading screen
    if (!admin || loading) {
        return (
            <div className="admin-loading">
                {!admin ? "Checking admin login..." : "Loading dashboard..."}
            </div>
        );
    }

    const totalStudents = students.filter(
        student => (student.role || "student") === "student"
    ).length;

    return (
        <div className="admin-container">

            <main className="admin-content">

                {error && (
                    <div className="admin-error">
                        <span>{error}</span>
                        <button onClick={fetchAllData}>Retry</button>
                    </div>
                )}

                {/* DASHBOARD OVERVIEW */}
                {activeTab === "dashboard" && (
                    <>

                        <div className="admin-welcome">
                            <h4>
                                Welcome, {admin.fullName || "Admin"}!
                            </h4>

                            <p>
                                Use the main navigation bar to manage
                                students, courses, assessments, and scholarships.
                            </p>
                        </div>

                        <div className="admin-stats">

                            <div className="admin-stat-card">
                                <h6>Total Students</h6>
                                <h3>{totalStudents}</h3>
                            </div>

                            <div className="admin-stat-card">
                                <h6>Total Courses</h6>
                                <h3>{courses.length}</h3>
                            </div>

                            <div className="admin-stat-card">
                                <h6>Total Assessments</h6>
                                <h3>{assessments.length}</h3>
                            </div>

                            <div className="admin-stat-card">
                                <h6>Total Scholarships</h6>
                                <h3>{scholarships.length}</h3>
                            </div>

                        </div>
                    </>
                )}

                {/* MANAGE STUDENTS */}
                {activeTab === "students" && (
                    <>
                        <h2>Manage Students</h2>

                        <p className="admin-subtitle">
                            View and manage registered students.
                        </p>

                        <div className="admin-table-wrapper">
                            <table className="admin-table">
                                <thead>
                                    <tr>
                                        <th>S.No</th>
                                        <th>Name</th>
                                        <th>Email</th>
                                        <th>Age</th>
                                        <th>Gender</th>
                                        <th>Mobile</th>
                                        <th>Education</th>
                                        <th>Action</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {students
                                        .filter(student =>
                                            (student.role || "student") === "student"
                                        )
                                        .map((student, index) => (
                                            <tr key={student.id}>
                                                <td>{index + 1}</td>
                                                <td>
                                                    {student.fullName ||
                                                        student.name || "-"}
                                                </td>
                                                <td>{student.email || "-"}</td>
                                                <td>{student.age || "-"}</td>
                                                <td>{student.gender || "-"}</td>
                                                <td>
                                                    {student.mobile ||
                                                        student.mobileNumber ||
                                                        "-"}
                                                </td>
                                                <td>{student.education || "-"}</td>
                                                <td>
                                                    <button
                                                        className="admin-delete-btn"
                                                        onClick={() =>
                                                            handleDeleteStudent(
                                                                student.id
                                                            )
                                                        }
                                                    >
                                                        Delete
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                </tbody>
                            </table>

                            {totalStudents === 0 && (
                                <p className="admin-empty">
                                    No students found.
                                </p>
                            )}
                        </div>
                    </>
                )}

                {/* MANAGE COURSES */}
                {activeTab === "courses" && (
                    <>
                        <h2>Manage Courses</h2>

                        <p className="admin-subtitle">
                            Add, edit, and delete courses.
                        </p>

                        <form
                            className="admin-form"
                            onSubmit={handleCourseSubmit}
                        >
                            <h4>
                                {editingCourseId !== null
                                    ? "Update Course"
                                    : "Add New Course"}
                            </h4>

                            <div className="admin-form-grid">
                                <input
                                    type="text"
                                    name="title"
                                    placeholder="Course Title"
                                    value={courseForm.title}
                                    onChange={handleCourseChange}
                                />

                                <input
                                    type="text"
                                    name="category"
                                    placeholder="Category"
                                    value={courseForm.category}
                                    onChange={handleCourseChange}
                                />

                                <select
                                    name="level"
                                    value={courseForm.level}
                                    onChange={handleCourseChange}
                                >
                                    <option value="">Select Level</option>
                                    <option value="Beginner">Beginner</option>
                                    <option value="Intermediate">Intermediate</option>
                                    <option value="Advanced">Advanced</option>
                                </select>

                                <input
                                    type="text"
                                    name="duration"
                                    placeholder="Duration (e.g. 3 Months)"
                                    value={courseForm.duration}
                                    onChange={handleCourseChange}
                                />
                            </div>

                            <textarea
                                name="description"
                                placeholder="Course Description"
                                rows="3"
                                value={courseForm.description}
                                onChange={handleCourseChange}
                            />

                            <div className="admin-form-actions">
                                <button
                                    type="submit"
                                    className="admin-submit-btn"
                                >
                                    {editingCourseId !== null
                                        ? "Update Course"
                                        : "Add Course"}
                                </button>

                                {editingCourseId !== null && (
                                    <button
                                        type="button"
                                        className="admin-cancel-btn"
                                        onClick={resetCourseForm}
                                    >
                                        Cancel
                                    </button>
                                )}
                            </div>
                        </form>

                        <h4 className="admin-section-heading">
                            Course List
                        </h4>

                        <div className="admin-table-wrapper">
                            <table className="admin-table">
                                <thead>
                                    <tr>
                                        <th>S.No</th>
                                        <th>Course</th>
                                        <th>Category</th>
                                        <th>Level</th>
                                        <th>Duration</th>
                                        <th>Action</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {courses.map((course, index) => (
                                        <tr key={course.id}>
                                            <td>{index + 1}</td>
                                            <td>{course.title || "-"}</td>
                                            <td>{course.category || "-"}</td>
                                            <td>{course.level || "-"}</td>
                                            <td>{course.duration || "-"}</td>
                                            <td>
                                                <button
                                                    className="admin-edit-btn"
                                                    onClick={() =>
                                                        handleEditCourse(course)
                                                    }
                                                >
                                                    Edit
                                                </button>

                                                <button
                                                    className="admin-delete-btn"
                                                    onClick={() =>
                                                        handleDeleteCourse(
                                                            course.id
                                                        )
                                                    }
                                                >
                                                    Delete
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>

                            {courses.length === 0 && (
                                <p className="admin-empty">
                                    No courses found.
                                </p>
                            )}
                        </div>
                    </>
                )}

                {/* ASSESSMENTS */}
                {activeTab === "assessments" && (
                    <>
                        <h2>Student Assessments</h2>

                        <p className="admin-subtitle">
                            View submitted student assessment details.
                        </p>

                        <div className="admin-table-wrapper">
                            <table className="admin-table">
                                <thead>
                                    <tr>
                                        <th>S.No</th>
                                        <th>Student Name</th>
                                        <th>Education</th>
                                        <th>Interest</th>
                                        <th>Career Goal</th>
                                        <th>Learning Mode</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {assessments.map((assessment, index) => {
                                        const student = students.find(
                                            item =>
                                                String(item.id) ===
                                                String(assessment.studentId)
                                        );

                                        return (
                                            <tr key={assessment.id}>
                                                <td>{index + 1}</td>
                                                <td>
                                                    {student?.fullName ||
                                                        student?.name ||
                                                        "Unknown Student"}
                                                </td>
                                                <td>
                                                    {assessment.educationLevel ||
                                                        assessment.education ||
                                                        "-"}
                                                </td>
                                                <td>{assessment.interest || "-"}</td>
                                                <td>{assessment.careerGoal || "-"}</td>
                                                <td>{assessment.learningMode || "-"}</td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>

                            {assessments.length === 0 && (
                                <p className="admin-empty">
                                    No assessments found.
                                </p>
                            )}
                        </div>
                    </>
                )}

                {/* SCHOLARSHIPS */}
                {activeTab === "scholarships" && (
                    <>
                        <h2>Manage Scholarships</h2>

                        <p className="admin-subtitle">
                            Add, edit, and delete scholarships.
                        </p>

                        <form
                            className="admin-form"
                            onSubmit={handleScholarshipSubmit}
                        >
                            <h4>
                                {editingScholarshipId !== null
                                    ? "Update Scholarship"
                                    : "Add New Scholarship"}
                            </h4>

                            <input
                                type="text"
                                name="name"
                                placeholder="Scholarship Name"
                                value={scholarshipForm.name}
                                onChange={handleScholarshipChange}
                            />

                            <textarea
                                name="eligibility"
                                placeholder="Eligibility"
                                rows="2"
                                value={scholarshipForm.eligibility}
                                onChange={handleScholarshipChange}
                            />

                            <textarea
                                name="benefit"
                                placeholder="Benefits"
                                rows="2"
                                value={scholarshipForm.benefit}
                                onChange={handleScholarshipChange}
                            />

                            <input
                                type="url"
                                name="website"
                                placeholder="Official Website URL"
                                value={scholarshipForm.website}
                                onChange={handleScholarshipChange}
                            />

                            <div className="admin-form-actions">
                                <button
                                    type="submit"
                                    className="admin-submit-btn"
                                >
                                    {editingScholarshipId !== null
                                        ? "Update Scholarship"
                                        : "Add Scholarship"}
                                </button>

                                {editingScholarshipId !== null && (
                                    <button
                                        type="button"
                                        className="admin-cancel-btn"
                                        onClick={resetScholarshipForm}
                                    >
                                        Cancel
                                    </button>
                                )}
                            </div>
                        </form>

                        <h4 className="admin-section-heading">
                            Scholarship List
                        </h4>

                        <div className="admin-table-wrapper">
                            <table className="admin-table">
                                <thead>
                                    <tr>
                                        <th>S.No</th>
                                        <th>Name</th>
                                        <th>Eligibility</th>
                                        <th>Benefit</th>
                                        <th>Website</th>
                                        <th>Action</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {scholarships.map((item, index) => (
                                        <tr key={item.id}>
                                            <td>{index + 1}</td>
                                            <td>{item.name || "-"}</td>
                                            <td>{item.eligibility || "-"}</td>
                                            <td>{item.benefit || "-"}</td>
                                            <td>
                                                {item.website ? (
                                                    <a
                                                        href={item.website}
                                                        target="_blank"
                                                        rel="noreferrer"
                                                    >
                                                        Visit Website
                                                    </a>
                                                ) : "-"}
                                            </td>
                                            <td>
                                                <button
                                                    className="admin-edit-btn"
                                                    onClick={() =>
                                                        handleEditScholarship(item)
                                                    }
                                                >
                                                    Edit
                                                </button>

                                                <button
                                                    className="admin-delete-btn"
                                                    onClick={() =>
                                                        handleDeleteScholarship(
                                                            item.id
                                                        )
                                                    }
                                                >
                                                    Delete
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>

                            {scholarships.length === 0 && (
                                <p className="admin-empty">
                                    No scholarships found.
                                </p>
                            )}
                        </div>
                    </>
                )}

                {/* Invalid section */}
                {![
                    "dashboard",
                    "students",
                    "courses",
                    "assessments",
                    "scholarships"
                ].includes(activeTab) && (
                        <div>
                            <h2>Section not found</h2>
                            <button
                                onClick={() => handleTabChange("dashboard")}
                            >
                                Go to Dashboard
                            </button>
                        </div>
                    )}

            </main>
        </div>
    );
}

export default AdminDashboard;
