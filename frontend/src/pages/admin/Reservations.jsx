import { useEffect, useState } from "react";
import socket from "../../socket/socket";
import { getAllReservations } from "../../services/admin.service";

export default function Reservations() {

    const [reservations, setReservations] = useState([]);

    useEffect(() => {

    loadReservations();

    socket.on("reservation-created", loadReservations);

    socket.on("reservation-cancelled", loadReservations);

    return () => {

        socket.off("reservation-created");

        socket.off("reservation-cancelled");

    };

}, []);

    async function loadReservations() {

        const data = await getAllReservations();

        setReservations(data);

    }

    return (
        <div className="space-y-6">
            <header className="rounded-[32px] border border-slate-200 bg-white p-8 shadow-sm">
                <h1 className="text-3xl font-semibold text-slate-900">Reservation Management</h1>
                <p className="mt-2 text-slate-600">Review all reservations created by users in one place.</p>
            </header>

            <div className="overflow-hidden rounded-[32px] border border-slate-200 bg-white shadow-sm">
                <table className="min-w-full divide-y divide-slate-200 text-sm text-slate-700">
                    <thead className="bg-slate-50 text-left font-medium text-slate-700">
                        <tr>
                            <th className="px-6 py-4">User</th>
                            <th className="px-6 py-4">Email</th>
                            <th className="px-6 py-4">Site</th>
                            <th className="px-6 py-4">Date</th>
                            <th className="px-6 py-4">Time</th>
                            <th className="px-6 py-4">Quantity</th>
                            <th className="px-6 py-4">Status</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 bg-white">
                        {reservations.length === 0 && (
                            <tr>
                                <td colSpan="7" className="px-6 py-10 text-center text-slate-500">
                                    No reservations found.
                                </td>
                            </tr>
                        )}
                        {reservations.map((r) => (
                            <tr key={r._id} className="hover:bg-slate-50">
                                <td className="px-6 py-4 font-medium text-slate-900">{r.userId?.name}</td>
                                <td className="px-6 py-4">{r.userId?.email}</td>
                                <td className="px-6 py-4">{r.timeSlotId?.siteName}</td>
                                <td className="px-6 py-4">{r.timeSlotId?.date}</td>
                                <td className="px-6 py-4">{r.timeSlotId?.time}</td>
                                <td className="px-6 py-4">{r.quantity}</td>
                                <td className="px-6 py-4">
                                    <span className={r.status === "ACTIVE" ? "rounded-full bg-emerald-100 px-3 py-1 text-emerald-700" : "rounded-full bg-red-100 px-3 py-1 text-red-700"}>
                                        {r.status}
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );

}