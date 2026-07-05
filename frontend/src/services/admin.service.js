import api from "../api/axios";

export const getDashboard = () =>
    api.get("/admin/dashboard");

export const getTimeSlots = () =>
    api.get("/admin/timeslots");

export const createTimeSlot = (data) =>
    api.post("/admin/timeslots", data);
export const getAllReservations = async () => {

    const res = await api.get("/admin/reservations");

    return res.data.data;

};
export const deleteTimeSlot = (id) =>
    api.delete(`/admin/timeslots/${id}`);