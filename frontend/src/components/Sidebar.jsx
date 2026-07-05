import { Link } from "react-router-dom";

export default function Sidebar({ admin }) {
  return (
    <div className="w-72 min-h-screen bg-slate-950 text-slate-100 px-6 py-8 shadow-xl">
      <div className="mb-10">
        <h1 className="text-3xl font-bold tracking-tight">ReservePro</h1>
        <p className="mt-2 text-sm text-slate-400">Fast admin and user booking control.</p>
      </div>

      <div className="space-y-3">
        {!admin && (
          <>
            <Link
              to="/dashboard"
              className="block rounded-2xl px-4 py-3 text-slate-100 transition hover:bg-slate-800 hover:text-white"
            >
              Dashboard
            </Link>

            <Link
              to="/dashboard/bookings"
              className="block rounded-2xl px-4 py-3 text-slate-100 transition hover:bg-slate-800 hover:text-white"
            >
              Book Tickets
            </Link>

            <Link
              to="/dashboard/reservations"
              className="block rounded-2xl px-4 py-3 text-slate-100 transition hover:bg-slate-800 hover:text-white"
            >
              My Reservations
            </Link>
          </>
        )}

        {admin && (
          <>
            <Link
              to="/admin"
              className="block rounded-2xl px-4 py-3 text-slate-100 transition hover:bg-slate-800 hover:text-white"
            >
              Dashboard
            </Link>

            <Link
              to="/admin/timeslots"
              className="block rounded-2xl px-4 py-3 text-slate-100 transition hover:bg-slate-800 hover:text-white"
            >
              Time Slots
            </Link>

            <Link
              to="/admin/reservations"
              className="block rounded-2xl px-4 py-3 text-slate-100 transition hover:bg-slate-800 hover:text-white"
            >
              Reservations
            </Link>
          </>
        )}
      </div>
    </div>
  );
}
