import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

const API = "http://localhost:3000";

function Login() {

    const navigate = useNavigate();

    const [form, setForm] = useState({
        email: "",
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

        if (!form.email.trim() || !form.password) {
            setError("Please enter email and password");
            return;
        }

        try {
            setLoading(true);

            const response = await axios.get(`${API}/students`, {
                params: {
                    email: form.email.trim().toLowerCase()
                }
            });

            const user = response.data.find(
                item => item.password === form.password
            );

            if (!user) {
                setError("Invalid email or password");
                return;
            }

            const loggedInUser = {
                ...user,
                role: user.role || "student"
            };

            sessionStorage.setItem(
                "loggedInStudent",
                JSON.stringify(loggedInUser)
            );

            alert("Login successful!");

            if (loggedInUser.role === "admin") {
                navigate("/admin-dashboard", { replace: true });
            } else {
                navigate("/dashboard", { replace: true });
            }

        } catch (error) {
            console.error(error);
            setError("Unable to login. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container d-flex justify-content-center py-5">
            <div className="card shadow p-4" style={{ width: "450px" }}>

                <h2 className="text-center">Welcome Back</h2>
                <p className="text-center text-muted">
                    Login to EduRestart
                </p>

                {error && (
                    <div className="alert alert-danger">{error}</div>
                )}

                <form onSubmit={handleSubmit}>

                    <div className="mb-3">
                        <label className="form-label">Email</label>
                        <input
                            type="email"
                            name="email"
                            className="form-control"
                            placeholder="Enter email"
                            value={form.email}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Password</label>
                        <input
                            type="password"
                            name="password"
                            className="form-control"
                            placeholder="Enter password"
                            value={form.password}
                            onChange={handleChange}
                        />
                    </div>

                    <button
                        type="submit"
                        className="btn btn-primary w-100"
                        disabled={loading}
                    >
                        {loading ? "Logging in..." : "Login"}
                    </button>

                </form>

                <p className="text-center mt-3 mb-0">
                    Don't have an account? <Link to="/register">Register</Link>
                </p>

            </div>
        </div>
    );
}

export default Login;
