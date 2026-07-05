import { useEffect, useState } from "react";
import { getDashboard } from "../../services/admin.service";

export default function Dashboard() {

    const [stats, setStats] = useState({
        totalSlots: 0,
        totalCapacity: 0,
        availableTickets: 0,
    });

    useEffect(() => {

        loadDashboard();

    }, []);

    const loadDashboard = async () => {

        try {

            const res = await getDashboard();

            setStats(res.data.data);

        } catch (err) {

            console.log(err);

        }

    };

    return (
        <div className="space-y-6">
            <header className="rounded-[32px] border border-slate-200 bg-white p-8 shadow-sm">
                <h1 className="text-3xl font-semibold text-slate-900">Admin Dashboard</h1>
                <p className="mt-2 text-slate-600">Overview of your reservation system metrics.</p>
            </header>

            <div className="grid gap-6 md:grid-cols-3">
                <div className="rounded-[32px] border border-slate-200 bg-white p-6 shadow-sm">
                    <p className="text-sm uppercase tracking-[0.2em] text-slate-400">Total Slots</p>
                    <h2 className="mt-4 text-4xl font-semibold text-slate-900">{stats.totalSlots}</h2>
                </div>

                <div className="rounded-[32px] border border-slate-200 bg-white p-6 shadow-sm">
                    <p className="text-sm uppercase tracking-[0.2em] text-slate-400">Total Capacity</p>
                    <h2 className="mt-4 text-4xl font-semibold text-slate-900">{stats.totalCapacity}</h2>
                </div>

                <div className="rounded-[32px] border border-slate-200 bg-white p-6 shadow-sm">
                    <p className="text-sm uppercase tracking-[0.2em] text-slate-400">Available Tickets</p>
                    <h2 className="mt-4 text-4xl font-semibold text-slate-900">{stats.availableTickets}</h2>
                </div>
            </div>
        </div>
    );
}