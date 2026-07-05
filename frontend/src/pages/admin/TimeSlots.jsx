import { useEffect, useState } from "react";
import {
  getTimeSlots,
  createTimeSlot,
  deleteTimeSlot,
} from "../../services/admin.service";
import socket from "../../socket/socket";
export default function TimeSlots() {
  const [slots, setSlots] = useState([]);

  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    siteName: "",
    date: "",
    time: "",
    capacity: "",
  });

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

  const loadSlots = async () => {
    try {
      const res = await getTimeSlots();
      setSlots(res.data.data);
    } catch (err) {
      console.log(err);
    }
  };

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      await createTimeSlot({
        ...form,
        capacity: Number(form.capacity),
      });

      alert("Time Slot Created");

      setForm({
        siteName: "",
        date: "",
        time: "",
        capacity: "",
      });

      loadSlots();
    } catch (err) {
      alert(err.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const removeSlot = async (id) => {
    if (!window.confirm("Delete this slot?")) return;

    await deleteTimeSlot(id);

    loadSlots();
  };

  return (
    <div className="space-y-6">
      <header className="rounded-[32px] border border-slate-200 bg-white p-8 shadow-sm">
        <h1 className="text-3xl font-semibold text-slate-900">Manage Time Slots</h1>
        <p className="mt-2 text-slate-600">Create and remove time slots to keep availability up to date.</p>
      </header>

      <form onSubmit={handleSubmit} className="rounded-[32px] border border-slate-200 bg-white p-8 shadow-sm">
        <div className="grid gap-4 md:grid-cols-2">
          <input
            className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 focus:border-blue-500"
            placeholder="Site Name"
            name="siteName"
            value={form.siteName}
            onChange={handleChange}
            required
          />

          <input
            className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 focus:border-blue-500"
            type="date"
            name="date"
            value={form.date}
            onChange={handleChange}
            required
          />

          <input
            className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 focus:border-blue-500"
            placeholder="10:00 AM"
            name="time"
            value={form.time}
            onChange={handleChange}
            required
          />

          <input
            className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 focus:border-blue-500"
            type="number"
            placeholder="Capacity"
            name="capacity"
            value={form.capacity}
            onChange={handleChange}
            required
          />
        </div>

        <button
          className="mt-6 inline-flex items-center justify-center rounded-2xl bg-slate-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-300"
          disabled={loading}
        >
          {loading ? "Creating..." : "Create Slot"}
        </button>
      </form>

      <div className="overflow-hidden rounded-[32px] border border-slate-200 bg-white shadow-sm">
        <table className="min-w-full divide-y divide-slate-200 text-sm text-slate-700">
          <thead className="bg-slate-50 text-left font-medium text-slate-700">
            <tr>
              <th className="px-6 py-4">Date</th>
              <th className="px-6 py-4">Time</th>
              <th className="px-6 py-4">Capacity</th>
              <th className="px-6 py-4">Available</th>
              <th className="px-6 py-4">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 bg-white">
            {slots.length === 0 && (
              <tr>
                <td colSpan="5" className="px-6 py-10 text-center text-slate-500">
                  No time slots available.
                </td>
              </tr>
            )}
            {slots.map((slot) => (
              <tr key={slot._id} className="hover:bg-slate-50">
                <td className="px-6 py-4 font-medium text-slate-900">{slot.date}</td>
                <td className="px-6 py-4">{slot.time}</td>
                <td className="px-6 py-4">{slot.capacity}</td>
                <td className="px-6 py-4">{slot.available}</td>
                <td className="px-6 py-4">
                  <button
                    onClick={() => removeSlot(slot._id)}
                    className="rounded-full bg-red-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-600"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}