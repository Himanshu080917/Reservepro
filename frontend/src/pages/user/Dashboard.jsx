import { useEffect, useState } from "react";
import { getTimeSlots } from "../../services/booking.service";
import socket from "../../socket/socket";
export default function UserDashboard() {
    const [slots, setSlots] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {

    loadSlots();

    socket.on("capacity-update", loadSlots);

    socket.on("timeslot-created", loadSlots);

    socket.on("timeslot-deleted", loadSlots);

    return () => {

        socket.off("capacity-update");

        socket.off("timeslot-created");

        socket.off("timeslot-deleted");

    };

}, []);

    async function loadSlots() {
        try {
            const data = await getTimeSlots();
            setSlots(data);
        } catch (err) {
            console.log(err);
        } finally {
            setLoading(false);
        }
    }

    if (loading) {
        return (
            <div className="rounded-[32px] border border-slate-200 bg-white p-10 shadow-sm text-center text-slate-600">
                Loading slots...
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <header className="rounded-[32px] border border-slate-200 bg-white p-8 shadow-sm">
                <h1 className="text-3xl font-semibold text-slate-900">Available Time Slots</h1>
                <p className="mt-2 text-slate-600">Browse open sessions and secure your booking quickly.</p>
            </header>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {slots.length === 0 && (
                    <div className="rounded-[32px] border border-slate-200 bg-white p-10 text-center text-slate-500 shadow-sm">
                        No slots available right now.
                    </div>
                )}

                {slots.map((slot) => (
                    <div key={slot._id} className="overflow-hidden rounded-[32px] border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
                        <div className="mb-4 flex items-start justify-between gap-4">
                            <div>
                                <h2 className="text-xl font-semibold text-slate-900">{slot.siteName}</h2>
                                <p className="mt-2 text-sm text-slate-500">{slot.date} · {slot.time}</p>
                            </div>
                            <span className="rounded-full bg-emerald-50 px-3 py-1 text-sm font-semibold text-emerald-700">{slot.available} left</span>
                        </div>

                        <div className="space-y-2 text-sm text-slate-600">
                            <p>Capacity: <span className="font-medium text-slate-900">{slot.capacity}</span></p>
                            <p className={slot.available === 0 ? "text-red-600 font-semibold" : "text-slate-700"}>
                                {slot.available === 0 ? "Sold Out" : "Open"}
                            </p>
                        </div>

                        <button className="mt-6 w-full rounded-2xl bg-slate-950 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-300" disabled>
                            View booking page
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}