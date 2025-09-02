import React from "react";
import { FaUserCircle, FaSignOutAlt } from "react-icons/fa";
import { Link } from "react-router-dom";

const AdminHeader: React.FC = () => {
  return (
    <header className="bg-[#1A3E72] text-white px-6 py-4 flex items-center justify-between shadow-md">
      {/* Logo / Title */}
      <Link to="/" className="text-2xl font-bold hover:text-gray-200">
        Reservation of flights
      </Link>

      {/* Navigation / Links */}
      <nav className="flex items-center space-x-4">
        <Link
          to="/admin"
          className="hover:bg-[#E7000B] px-3 py-1 rounded-md transition"
        >
          Dashboard
        </Link>
        <Link
          to="/admin/bookings"
          className="hover:bg-[#E7000B] px-3 py-1 rounded-md transition"
        >
          Bookings
        </Link>
        
      </nav>

      {/* User Profile / Logout */}
      <div className="flex items-center space-x-2">
        <FaUserCircle className="text-2xl" />
        <span>Admin</span>
        <button className="ml-2 bg-red-500 hover:bg-red-600 px-3 py-1 rounded-md flex items-center transition">
          <FaSignOutAlt className="mr-1" />
          Logout
        </button>
      </div>
    </header>
  );
};

export default AdminHeader;
