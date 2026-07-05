import api from "../api/axios";

/*
|--------------------------------------------------------------------------
| Get Available Time Slots
|--------------------------------------------------------------------------
*/

export const getTimeSlots = async () => {
    const res = await api.get("/admin/timeslots");
    return res.data.data;
};

/*
|--------------------------------------------------------------------------
| Book Tickets
|--------------------------------------------------------------------------
*/

export const createBooking = async (data) => {
    const res = await api.post("/booking", data);
    return res.data;
};

/*
|--------------------------------------------------------------------------
| My Reservations
|--------------------------------------------------------------------------
*/

export const getMyReservations = async () => {

    const res = await api.get("/booking/my");

    return res.data.data;

};

/*
|--------------------------------------------------------------------------
| Cancel Reservation
|--------------------------------------------------------------------------
*/

export const cancelReservation = async (id) => {
    const res = await api.delete(`/booking/${id}`);
    return res.data;
};