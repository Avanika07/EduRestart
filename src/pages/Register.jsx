import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

const API = "http://localhost:3000";

function Register() {

    const navigate = useNavigate();

    const [form, setForm] = useState({
        fullName: "",
        age: "",
        gender: "",
        email: "",
        mobile: "",
        education: "",
        password: ""
    });

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
        setError("");
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        if (Object.values(form).some(value => !String(value).trim())) {
            setError("Please fill all fields");
            return;
        }

        if (Number(form.age) < 1 || Number(form.age) > 100) {
            setError("Enter a valid age");
            return;
        }

        if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) {
            setError("Enter a valid email address");
            return;
        }

        if (!/^\d{10}$/.test(form.mobile.trim())) {
            setError("Mobile number must contain 10 digits");
            return;
        }

        if (form.password.length < 6) {
            setError("Password must contain at least 6 characters");
            return;
        }

        try {
            setLoading(true);

            const email = form.email.trim().toLowerCase();

            const response = await axios.get(`${API}/students`, {
                params: { email }
            });

            if (response.data.length > 0) {
                setError("Email already registered. Please login.");
                return;
            }

            const studentData = {
                fullName: form.fullName.trim(),
                age: Number(form.age),
                gender: form.gender,
                email,
                mobile: form.mobile.trim(),
                mobileNumber: form.mobile.trim(),
                education: form.education,
                password: form.password,
                role: "student"
            };

            await axios.post(`${API}/students`, studentData);

            alert("Registration successful! Please login.");
            navigate("/login");

        } catch (error) {
            console.error(error);
            setError("Registration failed. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container d-flex justify-content-center py-5">
            <div className="card shadow p-4" style={{ width: "550px" }}>

                <h2 className="text-center">Create Account</h2>
                <p className="text-center text-muted">
                    Register to EduRestart
                </p>

                {error && (
                    <div className="alert alert-danger">{error}</div>
                )}

                <form onSubmit={handleSubmit}>

                    <div className="mb-3">
                        <label className="form-label">Full Name</label>
                        <input
                            className="form-control"
                            name="fullName"
                            value={form.fullName}
                            onChange={handleChange}
                            placeholder="Enter full name"
                        />
                    </div>

                    <div className="row">
                        <div className="col-md-6 mb-3">
                            <label className="form-label">Age</label>
                            <input
                                type="number"
                                className="form-control"
                                name="age"
                                value={form.age}
                                onChange={handleChange}
                                placeholder="Enter age"
                            />
                        </div>

                        <div className="col-md-6 mb-3">
                            <label className="form-label">Gender</label>
                            <select
                                className="form-select"
                                name="gender"
                                value={form.gender}
                                onChange={handleChange}
                            >
                                <option value="">Select Gender</option>
                                <option value="Male">Male</option>
                                <option value="Female">Female</option>
                                <option value="Other">Other</option>
                            </select>
                        </div>
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Email</label>
                        <input
                            type="email"
                            className="form-control"
                            name="email"
                            value={form.email}
                            onChange={handleChange}
                            placeholder="Enter email"
                        />
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Mobile Number</label>
                        <input
                            type="tel"
                            className="form-control"
                            name="mobile"
                            value={form.mobile}
                            onChange={handleChange}
                            placeholder="10 digit mobile number"
                        />
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Education</label>
                        <select
                            className="form-select"
                            name="education"
                            value={form.education}
                            onChange={handleChange}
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

                    <div className="mb-3">
                        <label className="form-label">Password</label>
                        <input
                            type="password"
                            className="form-control"
                            name="password"
                            value={form.password}
                            onChange={handleChange}
                            placeholder="Create password"
                        />
                    </div>

                    <button
                        className="btn btn-primary w-100"
                        type="submit"
                        disabled={loading}
                    >
                        {loading ? "Registering..." : "Register"}
                    </button>
                </form>

                <p className="text-center mt-3 mb-0">
                    Already have an account? <Link to="/login">Login</Link>
                </p>

            </div>
        </div>
    );
}

export default Register;
