import { Link } from "react-router-dom";
import { useAuth } from "../store/useAuth";

export default function Navbar() {

  const { user, role, logout } = useAuth();

  return (
    <div className="bg-blue-600 text-white p-4 flex justify-between">

      <div className="flex gap-4">

        <Link to="/">Home</Link>

        <Link to="/saved">Saved</Link>

        {/* ✅ ROLE BASED DASHBOARD LINK */}
        {role === "candidate" && (
          <Link to="/candidate-dashboard">Dashboard</Link>
        )}

        {role === "recruiter" && (
          <Link to="/recruiter-dashboard">Dashboard</Link>
        )}

      </div>

      <div className="flex gap-3 items-center">

        <span className="text-sm">{user?.email}</span>

        <button
          onClick={logout}
          className="bg-red-500 px-2 py-1 rounded"
        >
          Logout
        </button>

      </div>

    </div>
  );
}