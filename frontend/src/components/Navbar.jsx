import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="bg-white border-b border-slate-200 shadow-sm">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        <div>
          <p className="text-slate-900 text-lg font-semibold">Reservation System</p>
          <p className="text-slate-500 text-sm">Manage bookings and time slots with ease.</p>
        </div>

        <div className="flex items-center gap-4">
          <span className="text-slate-700 font-medium">{user.name}</span>
          <button
            onClick={handleLogout}
            className="inline-flex items-center justify-center rounded-full bg-red-500 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-red-600"
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}
