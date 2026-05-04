// src/components/Navbar.jsx
import { Link } from "react-router-dom";
import {
  FaSearch,
  FaMoon,
  FaSun,
  FaBars,
  FaTimes,
} from "react-icons/fa";
import { useState, useEffect } from "react";

export default function Navbar() {
  // ✅ initialize correctly from localStorage
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("theme") || "light";
  });

  const [menuOpen, setMenuOpen] = useState(false);

  // ✅ apply theme instantly
  useEffect(() => {
    const root = document.documentElement;

    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }

    localStorage.setItem("theme", theme);
  }, [theme]);

  return (
    <div className="sticky top-0 z-50 bg-white dark:bg-black border-b border-gray-200 dark:border-gray-800 backdrop-blur">

      <div className="flex justify-between items-center px-4 md:px-8 py-4">

        {/* LOGO */}
        <div>
          <h1 className="text-lg md:text-xl font-bold text-black dark:text-white">
            Dev<span className="text-purple-500">Diaries</span>
          </h1>
          <p className="text-xs text-gray-500 dark:text-gray-400">
            MADE BY TECHIES
          </p>
        </div>

        {/* DESKTOP NAV */}
        <div className="hidden md:flex items-center gap-8 text-sm text-black dark:text-white">
          <Link to="/" className="hover:text-purple-500">Home</Link>
          <Link to="/episodes" className="hover:text-purple-500">Episodes</Link>
          <Link to="/guests" className="hover:text-purple-500">Guests</Link>
          <Link to="/community" className="hover:text-purple-500">Community</Link>
          <Link to="/resources" className="hover:text-purple-500">Resources</Link>
          <Link to="/about" className="hover:text-purple-500">About</Link>
        </div>

        {/* ACTIONS */}
        <div className="flex items-center gap-3 md:gap-4">

          <FaSearch className="hidden md:block cursor-pointer text-black dark:text-white hover:text-purple-500" />

          {/* ✅ TOGGLE */}
          <button
            onClick={() =>
              setTheme(theme === "dark" ? "light" : "dark")
            }
          >
            {theme === "dark" ? (
              <FaSun className="text-yellow-400" />
            ) : (
              <FaMoon className="text-purple-500" />
            )}
          </button>

          <button className="hidden md:block border border-purple-500 px-4 py-2 rounded-lg text-purple-500 hover:bg-purple-500 hover:text-white">
            Sponsor
          </button>

          <button className="hidden md:block bg-purple-600 px-4 py-2 rounded-lg text-white hover:bg-purple-700">
            Join
          </button>

          {/* MOBILE MENU */}
          <button
            className="md:hidden text-black dark:text-white"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {/* MOBILE MENU */}
      {menuOpen && (
        <div className="md:hidden bg-white dark:bg-black border-t border-gray-200 dark:border-gray-800 px-6 py-6">
          <div className="flex flex-col space-y-4 text-base font-medium text-black dark:text-white">
            <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>
            <Link to="/episodes" onClick={() => setMenuOpen(false)}>Episodes</Link>
            <Link to="/guests" onClick={() => setMenuOpen(false)}>Guests</Link>
            <Link to="/community" onClick={() => setMenuOpen(false)}>Community</Link>
            <Link to="/resources" onClick={() => setMenuOpen(false)}>Resources</Link>
            <Link to="/about" onClick={() => setMenuOpen(false)}>About</Link>
          </div>
<div className="flex items-center gap-3">

  {/* SPONSOR BUTTON */}
 <Link
          to="./sponsor"
          className="px-4 py-2 rounded-lg border border-purple-500 text-purple-500 hover:bg-purple-500 hover:text-white transition"
        >
          Sponsor
        </Link>

  {/* JOIN BUTTON (PRIMARY CTA) */}
  <a
    href="./join"
    className="px-5 py-2 text-sm bg-purple-600 text-white rounded-lg hover:scale-105 transition"
  >
    Join 
  </a>

</div>
        </div>
      )}
    </div>
  );
}