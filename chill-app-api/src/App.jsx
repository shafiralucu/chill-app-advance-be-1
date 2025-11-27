// src/App.jsx
import { Routes, Route, Navigate } from "react-router-dom";
import { useSelector } from "react-redux";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Movies from "./pages/Movies";
import TaskMovies from "./pages/TaskMovies";
import AddMovie from "./pages/AddMovie";
import Upload from "./pages/Upload";

import Login from "./pages/Login";
import Register from "./pages/Register";
import VerifyEmail from "./pages/VerifyEmail";

export default function App() {
  const token = useSelector((s) => s.auth.token);
  const isAuthed = Boolean(token);

  return (
    <>
      {/* Navbar & Footer only when logged in */}
      {isAuthed && <Navbar />}

      <Routes>
        {/* Public Auth Routes */}
        {!isAuthed && (
          <>
            {/* Default: Login page */}
            <Route path="/" element={<Login />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/verify-email" element={<VerifyEmail />} />
          </>
        )}

        {/* Protected App Routes */}
        {isAuthed && (
          <>
            {/* Default after login: Movies page */}
            <Route path="/" element={<Movies />} />
            <Route path="/movies" element={<Movies />} />
            <Route path="/task-movies" element={<TaskMovies />} />
            <Route path="/add-movie" element={<AddMovie />} />
            <Route path="/upload" element={<Upload />} />
          </>
        )}

        {/* Fallback: send user to the right home */}
        <Route
          path="*"
          element={<Navigate to={isAuthed ? "/movies" : "/login"} replace />}
        />
      </Routes>

      {isAuthed && <Footer />}
    </>
  );
}
