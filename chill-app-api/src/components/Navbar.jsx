import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { logout } from "../store/redux/authSlice";

export default function Navbar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  return (
    <nav className="nav">
      <div className="nav-left">
        <Link to="/movies" className="nav-logo">
          <img src="/assets/Logo.png" alt="Chill Logo" />
        </Link>
        <div className="nav-links">
          <Link to="/movies">Movies</Link>
          <Link to="/add-movie">Add Movie</Link>
          <Link to="/task-movies">Task Movies</Link>
          <Link to="/upload">Upload</Link>
        </div>
      </div>

      <div className="nav-right">
        <button type="button" className="btn-ghost" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </nav>
  );
}
