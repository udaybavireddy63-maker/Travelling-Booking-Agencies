import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import "./Navbar.css";

function Navbar() {
  const navigate = useNavigate();

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const loginStatus = localStorage.getItem("isLoggedIn");
    const loggedUser = JSON.parse(localStorage.getItem("loggedUser"));

    if (loginStatus === "true") {
      setIsLoggedIn(true);
      setUser(loggedUser);
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("loggedUser");

    setIsLoggedIn(false);
    setUser(null);

    navigate("/login");
  };

  return (
    <nav className="navbar">
      <h2 className="logo">TravelGo ✈️</h2>

      {/* CENTER MENU */}
      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/packages">Packages</Link>
        <Link to="/booking">Booking</Link>
      </div>

      {/* RIGHT SIDE */}
      <div className="auth-buttons">
        {!isLoggedIn ? (
          <>
            <Link to="/login">
              <button className="login-btn">Login</button>
            </Link>

            <Link to="/signup">
              <button className="signup-btn">Sign Up</button>
            </Link>
          </>
        ) : (
          <>
            <span className="user-name">
              👤 {user?.name || "User"}
            </span>

            <button className="logout-btn" onClick={handleLogout}>
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;