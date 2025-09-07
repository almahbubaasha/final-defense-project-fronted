import { faHeart, faUser } from "@fortawesome/free-regular-svg-icons";
import { faCartShopping, faShieldHalved } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React, { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
// import { useCart } from "../../../hooks";
import { useAuth } from "../../../AuthContext";
import { useDispatch } from "react-redux";
import { userLogoutAction } from "../../../redux/actions/userAction";

const Header = ({ totalServices, name, searchQuery, setSearchQuery }) => {
  const navigate = useNavigate();
  const { isAuthenticated, logout } = useAuth();
  // const { cart } = useCart();
  const dispatch = useDispatch();

  const [openDropdown, setOpenDropdown] = useState(null);
  const dropdownRefs = useRef({});

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      const isClickInsideAny = Object.values(dropdownRefs.current).some(
        (ref) => ref && ref.contains(event.target)
      );
      if (!isClickInsideAny) setOpenDropdown(null);
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggleDropdown = (key) => {
    setOpenDropdown(openDropdown === key ? null : key);
  };

  const [navCollapsed, setNavCollapsed] = useState(false);
  const handleNavCollapse = () => setNavCollapsed(!navCollapsed);

  const logOutUser = () => {
    logout(() => {
      dispatch(userLogoutAction());
      navigate("/");
    });
  };

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto flex flex-wrap items-center justify-between px-5 py-4">
        {/* Logo */}
        <Link
          to="/"
          className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-red-500 to-red-400"
        >
          Student<span className="text-red-500">Site</span>
        </Link>

        {/* Mobile Toggle */}
        <button
          className="text-gray-700 focus:outline-none md:hidden"
          aria-controls="navbarSupportedContent"
          aria-expanded={navCollapsed}
          aria-label="Toggle navigation"
          onClick={handleNavCollapse}
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M4 6h16M4 12h16M4 18h16"
            ></path>
          </svg>
        </button>

        {/* Desktop & Mobile Menu */}
        <div
          className={`w-full md:flex md:w-auto transition-all duration-300 ${
            navCollapsed ? "block" : "hidden"
          }`}
        >
          <ul className="flex flex-col md:flex-row md:items-center md:gap-6 pt-4 md:pt-0">
            {isAuthenticated && (
              <li className="font-semibold">
                <Link
                  className="hover:text-green-500 transition-colors duration-200"
                  to="/user/dashboard"
                >
                  User Dashboard
                </Link>
              </li>
            )}
            <li className="relative" ref={(el) => (dropdownRefs.current.user = el)}>
              <button
                onClick={() => toggleDropdown("user")}
                className="flex items-center gap-1 font-semibold text-gray-700 hover:text-green-500 transition-colors duration-200 focus:outline-none"
              >
                <FontAwesomeIcon icon={faUser} /> Account
              </button>
              <div
                className={`absolute right-0 mt-2 w-48 bg-white border rounded-md shadow-lg overflow-hidden transition-all duration-300 ${
                  openDropdown === "user" ? "opacity-100 scale-100" : "opacity-0 scale-95 pointer-events-none"
                }`}
              >
                <Link
                  to="/admin/dashboard"
                  className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                >
                  Admin
                </Link>
                <Link
                  to="/register"
                  className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                >
                  Register
                </Link>
                {isAuthenticated ? (
                  <button
                    onClick={logOutUser}
                    className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-100"
                  >
                    Log Out
                  </button>
                ) : (
                  <Link
                    to="/login"
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  >
                    User Login
                  </Link>
                )}
              </div>
            </li>

            <li>
              {isAuthenticated ? (
                <button
                  onClick={logOutUser}
                  className="bg-green-500 text-white px-4 py-2 rounded-md hover:bg-green-600 transition-colors duration-200"
                >
                  Log Out
                </button>
              ) : (
                <Link
                  to="/admin-login"
                  className="flex items-center gap-1 bg-teal-500 text-white px-4 py-2 rounded-md hover:bg-teal-600 transition-colors duration-200"
                >
                  <FontAwesomeIcon icon={faShieldHalved} /> Admin Login
                </Link>
              )}
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Header;
