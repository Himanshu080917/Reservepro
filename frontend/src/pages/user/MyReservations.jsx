import { useEffect, useState } from "react";
import {
    getMyReservations,
    cancelReservation,
} from "../../services/booking.service";
import socket from "../../socket/socket";   
export default function MyReservations() {

    const [reservations, setReservations] = useState([]);

    useEffect(() => {

    loadReservations();

    socket.on("booking-success", loadReservations);

    socket.on("reservation-cancelled", loadReservations);

    return () => {

        socket.off("booking-success");

        socket.off("reservation-cancelled");

    };

}, []);

    async function loadReservations() {
    try {
        const data = await getMyReservations();

        console.log("Reservations API Response:", data);

        setReservations(data);
    } catch (err) {
        console.error(err);
    }
}

    async function handleCancel(id) {

        if (!window.confirm("Cancel this reservation?")) {
            return;
        }

        await cancelReservation(id);

        alert("Reservation cancelled");

        loadReservations();

    }

    return (
        <div className="space-y-6">
            <header className="rounded-[32px] border border-slate-200 bg-white p-8 shadow-sm">
                <h1 className="text-3xl font-semibold text-slate-900">My Reservations</h1>
                <p className="mt-2 text-slate-600">View your active bookings and cancel reservations when needed.</p>
            </header>

            <div className="overflow-hidden rounded-[32px] border border-slate-200 bg-white shadow-sm">
                <table className="min-w-full divide-y divide-slate-200">
                    <thead className="bg-slate-50 text-left text-sm font-medium text-slate-700">
                        <tr>
                            <th className="px-6 py-4">Site</th>
                            <th className="px-6 py-4">Date</th>
                            <th className="px-6 py-4">Time</th>
                            <th className="px-6 py-4">Quantity</th>
                            <th className="px-6 py-4">Status</th>
                            <th className="px-6 py-4">Action</th>
                        </tr>
                    </thead>

                    <tbody className="divide-y divide-slate-200 bg-white text-sm text-slate-700">
                        {reservations.length === 0 && (
                            <tr>
                                <td colSpan="6" className="px-6 py-10 text-center text-slate-500">
                                    No reservations found.
                                </td>
                            </tr>
                        )}
                        {reservations.map((r) => (
                            <tr key={r._id} className="hover:bg-slate-50">
                                <td className="px-6 py-4 font-medium text-slate-900">{r.timeSlotId?.siteName}</td>
                                <td className="px-6 py-4">{r.timeSlotId?.date}</td>
                                <td className="px-6 py-4">{r.timeSlotId?.time}</td>
                                <td className="px-6 py-4">{r.quantity}</td>
                                <td className="px-6 py-4">
                                    <span className={r.status === "ACTIVE" ? "rounded-full bg-emerald-100 px-3 py-1 text-emerald-700" : "rounded-full bg-red-100 px-3 py-1 text-red-700"}>
                                        {r.status}
                                    </span>
                                </td>
                                <td className="px-6 py-4">
                                    {r.status === "ACTIVE" && (
                                        <button
                                            className="rounded-full bg-red-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-600"
                                            onClick={() => handleCancel(r._id)}
                                        >
                                            Cancel
                                        </button>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );

}