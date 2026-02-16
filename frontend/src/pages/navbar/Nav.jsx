import { NavLink } from "react-router-dom";
import { FiShoppingBag, FiSearch, FiUser, FiShoppingCart, FiLogIn } from "react-icons/fi";
import { MdAdminPanelSettings } from "react-icons/md";
import "./nav.css";
import { useSelector } from "react-redux";
import { useEffect, useRef, useState } from "react";

const Nav = () => {
  const { isLoading, value } = useSelector((state) => state.user);

  const [hide, setHide] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      // console.log(currentScrollY);

      if (currentScrollY > lastScrollY.current && currentScrollY > 80) {
        // scroll down
        setHide(true);
      } else {
        // scroll up
        setHide(false);
      }

      lastScrollY.current = currentScrollY;
      // console.log(lastScrollY);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (isLoading) {
    return null;
  }

  return (
    <nav className={`navbar ${hide ? "hide" : ""}`}>
      <div className="nav-container">
        {/* Logo Section */}
        <div className="nav-logo">
          <NavLink to="/">
            <span className="logo-accent">Fit</span>Track
          </NavLink>
        </div>

        <div className="nav-links">
          {/* Public Links */}
          <NavLink
            to="/"
            className={({ isActive }) => (isActive ? "nav-item active" : "nav-item")}
          >
            <FiShoppingBag className="nav-icon" />
            <span>Shopping</span>
          </NavLink>
          <NavLink
            to="/search"
            className={({ isActive }) => (isActive ? "nav-item active" : "nav-item")}
          >
            <FiSearch className="nav-icon" />
            <span>Search</span>
          </NavLink>
          {!value ? (
            <>
              <NavLink
                to="/login"
                className="nav-auth-btn"
              >
                <FiLogIn />
                <span>Login</span>
              </NavLink>
            </>
          ) : (
            <>
              <NavLink
                to="/cart"
                className={({ isActive }) => (isActive ? "nav-item active" : "nav-item")}
              >
                <FiShoppingCart className="nav-icon" />
                <span>Cart</span>
                <span className="cart-badge">0</span>
              </NavLink>

              <NavLink
                to="/profile"
                className={({ isActive }) => (isActive ? "nav-item active" : "nav-item")}
              >
                <FiUser className="nav-icon" />
                <span>Profile</span>
              </NavLink>
            </>
          )}
          {value?.isAdmin && (
            <NavLink
              to="/admin/dashboard"
              className={({ isActive }) => (isActive ? "nav-item active" : "nav-item")}
            >
              <MdAdminPanelSettings className="nav-icon" />
              <span>Dashboard</span>
            </NavLink>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Nav;
