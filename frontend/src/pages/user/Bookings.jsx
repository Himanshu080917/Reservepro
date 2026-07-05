import { useEffect, useState } from "react";
import {
    getTimeSlots,
    createBooking,
} from "../../services/booking.service";
import socket from "../../socket/socket";

export default function Booking() {

    const [slots, setSlots] = useState([]);
    const [quantity, setQuantity] = useState({});
    const [toast, setToast] = useState(null);

    useEffect(() => {
        loadSlots();

        socket.on("capacity-update", loadSlots);
        socket.on("timeslot-created", loadSlots);
        socket.on("timeslot-deleted", loadSlots);
        socket.on("booking-success", handleBookingSuccess);
        socket.on("booking-failed", handleBookingFailure);

        return () => {
            socket.off("capacity-update");
            socket.off("timeslot-created");
            socket.off("timeslot-deleted");
            socket.off("booking-success", handleBookingSuccess);
            socket.off("booking-failed", handleBookingFailure);
        };
    }, []);

    useEffect(() => {
        if (!toast) return;

        const timer = setTimeout(() => setToast(null), 4000);

        return () => clearTimeout(timer);
    }, [toast]);

    async function loadSlots() {
        try {
            const data = await getTimeSlots();
            setSlots(data);
        } catch (err) {
            console.log(err);
        }
    }

    function handleBookingSuccess(payload) {
        const message = payload?.message || "Your booking is confirmed.";
        setToast({ type: "success", message });
        loadSlots();
    }

    function handleBookingFailure(payload) {
        const message = payload?.message || "Your booking could not be completed.";
        setToast({ type: "error", message });
    }

    async function handleBooking(slotId) {
        const qty = Number(quantity[slotId] || 1);

        try {
            await createBooking({
                timeSlotId: slotId,
                quantity: qty,
            });

            setToast({
                type: "success",
                message: "Booking request submitted. Confirmation will follow shortly.",
            });

            loadSlots();
        } catch (err) {
            setToast({
                type: "error",
                message: err.response?.data?.message || "Booking failed",
            });
        }
    }

    return (
        <div className="space-y-6">
            {toast && (
                <div className={`fixed right-6 top-6 z-50 w-[320px] rounded-3xl border px-5 py-4 shadow-lg ${toast.type === "success" ? "border-emerald-200 bg-emerald-50 text-emerald-900" : "border-rose-200 bg-rose-50 text-rose-900"}`}>
                    <p className="font-semibold">{toast.type === "success" ? "Booking Confirmed" : "Booking Failed"}</p>
                    <p className="mt-2 text-sm">{toast.message}</p>
                </div>
            )}

            <header className="rounded-[32px] border border-slate-200 bg-white p-8 shadow-sm">
                <h1 className="text-3xl font-semibold text-slate-900">Book Tickets</h1>
                <p className="mt-2 text-slate-600">Choose a time slot and reserve your tickets instantly.</p>
            </header>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {slots.length === 0 && (
                    <div className="rounded-[32px] border border-slate-200 bg-white p-10 text-center text-slate-500 shadow-sm">
                        No available slots at this time.
                    </div>
                )}

                {slots.map((slot) => (
                    <div key={slot._id} className="overflow-hidden rounded-[32px] border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
                        <div className="mb-4 flex items-center justify-between gap-3">
                            <div>
                                <h2 className="text-xl font-semibold text-slate-900">{slot.siteName}</h2>
                                <p className="mt-2 text-sm text-slate-500">{slot.date} · {slot.time}</p>
                            </div>
                            <span className="rounded-full bg-blue-50 px-3 py-1 text-sm font-medium text-blue-700">{slot.available} left</span>
                        </div>

                        <div className="space-y-2 text-sm text-slate-600">
                            <p>Capacity: {slot.capacity}</p>
                            <p className={slot.available === 0 ? "text-red-600 font-semibold" : "text-emerald-600 font-semibold"}>
                                {slot.available === 0 ? "Sold Out" : "Available"}
                            </p>
                        </div>

                        <div className="mt-5 space-y-3">
                            <input
                                type="number"
                                min="1"
                                max={slot.available}
                                value={quantity[slot._id] || 1}
                                onChange={(e) =>
                                    setQuantity({
                                        ...quantity,
                                        [slot._id]: e.target.value,
                                    })
                                }
                                className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 focus:border-blue-500"
                            />
                            <button
                                onClick={() => handleBooking(slot._id)}
                                className="w-full rounded-2xl bg-slate-950 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-300"
                                disabled={slot.available === 0}
                            >
                                {slot.available === 0 ? "Sold Out" : "Book Now"}
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );

}