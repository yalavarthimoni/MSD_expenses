import React from "react";
import { Link } from "react-router-dom";

const Navbar = ({ isLoggedIn, setIsLoggedIn }) => {
  const handleLogout = () => {
    localStorage.setItem("isLoggedIn", "false");
    localStorage.removeItem("currentUser");
    setIsLoggedIn(false);
    alert("Logged out successfully!");
  };

  return (
    <div className="navbar">
      <div className="nav-left">
        {!isLoggedIn && <Link to="/">Home</Link>}
        {isLoggedIn && (
          <>
            <Link to="/income">Set Income</Link>
            <Link to="/budget">Budget</Link>
          </>
        )}
      </div>
      {isLoggedIn && (
        <div className="nav-right">
          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>
      )}
    </div>
  );
};

export default Navbar;
