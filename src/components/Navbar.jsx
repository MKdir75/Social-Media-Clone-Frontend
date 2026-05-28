import React from "react";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="bg-blue-600 text-white p-4 flex justify-between items-center">
      <h1 className="font-bold text-xl">SocialApp</h1>
      <div className="flex gap-6">
        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive ? "text-yellow-300 font-semibold" : "hover:text-gray-200"
          }
        >
          Home
        </NavLink>
        <NavLink
          to="/profile"
          className={({ isActive }) =>
            isActive ? "text-yellow-300 font-semibold" : "hover:text-gray-200"
          }
        >
          Profile
        </NavLink>
        <NavLink
          to="/chat"
          className={({ isActive }) =>
            isActive ? "text-yellow-300 font-semibold" : "hover:text-gray-200"
          }
        >
          Chat
        </NavLink>
        <NavLink
          to="/login"
          className={({ isActive }) =>
            isActive ? "text-yellow-300 font-semibold" : "hover:text-gray-200"
          }
        >
          Login
        </NavLink>
        <NavLink
          to="/signup"
          className={({ isActive }) =>
            isActive ? "text-yellow-300 font-semibold" : "hover:text-gray-200"
          }
        >
          Signup
        </NavLink>
      </div>
    </nav>
  );
};

export default Navbar;
