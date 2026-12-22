import { useState } from "react";

import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Assessment from "./pages/Assessment";
import Recommendations from "./pages/Recommendations";
import Courses from "./pages/Courses";
import Scholarships from "./pages/Scholarships";
import Dashboard from "./pages/Dashboard";
import AdminDashboard from "./pages/AdminDashboard";
import SavedCourses from "./pages/SavedCourses";

import "./App.css";

function App() {

  return (

    <BrowserRouter>

      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/register" element={<Register />} />

        <Route path="/login" element={<Login />} />

        <Route path="/assessment" element={<Assessment />} />

        <Route path="/assessment" element={<Assessment />} />

        <Route path="/recommendations" element={<Recommendations />} />

        <Route path="/dashboard" element={<Dashboard />} />

        <Route path="/admin-dashboard" element={<AdminDashboard />} />

        <Route path="/saved" element={<SavedCourses />} />

        <Route path="/courses" element={<Courses />} />

        <Route path="/scholarships" element={<Scholarships />} />

      </Routes>

      <Footer />

    </BrowserRouter>

  );

}

export default App;