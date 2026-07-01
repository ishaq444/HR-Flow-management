import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="flex flex-wrap gap-4 bg-gray-900 text-white px-6 py-4">
      <Link to="/" className="hover:text-blue-400">Landing</Link>
      <Link to="/login" className="hover:text-blue-400">Login</Link>
      <Link to="/dashboard" className="hover:text-blue-400">Dashboard</Link>
      <Link to="/employees" className="hover:text-blue-400">Employees</Link>
      <Link to="/attendance" className="hover:text-blue-400">Attendance</Link>
      <Link to="/leave" className="hover:text-blue-400">Leave</Link>
      <Link to="/profile" className="hover:text-blue-400">Profile</Link>
      <Link to="/settings" className="hover:text-blue-400">Settings</Link>
    </nav>
  );
}

export default Navbar;