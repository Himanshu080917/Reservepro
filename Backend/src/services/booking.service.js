const TimeSlot = require("../models/TimeSlot");
const Reservation = require("../models/Reservation");

/*
|--------------------------------------------------------------------------
| CREATE RESERVATION
|--------------------------------------------------------------------------
*/

exports.createReservation = async (userId, timeSlotId, quantity) => {

    console.log("Starting booking...");

    // Atomic update to prevent overselling
    const slot = await TimeSlot.findOneAndUpdate(
        {
            _id: timeSlotId,
            available: { $gte: quantity }
        },
        {
            $inc: {
                available: -quantity
            }
        },
        {
            returnDocument: "after"
        }
    );

    console.log("Slot:", slot);

    if (!slot) {
        throw new Error("Tickets sold out");
    }

    const reservation = await Reservation.create({
        userId,
        timeSlotId,
        quantity,
        status: "ACTIVE"
    });

    console.log("Reservation created");

    return {
        reservation,
        slot
    };
};

/*
|--------------------------------------------------------------------------
| CANCEL RESERVATION
|--------------------------------------------------------------------------
*/

exports.cancelReservation = async (reservationId, userId) => {

    const reservation = await Reservation.findById(reservationId);

    if (!reservation) {
        throw new Error("Reservation not found");
    }

    // IDOR Protection
    if (reservation.userId.toString() !== userId.toString()) {
        throw new Error("Unauthorized");
    }

    if (reservation.status === "CANCELLED") {
        throw new Error("Reservation already cancelled");
    }

    const slot = await TimeSlot.findByIdAndUpdate(
        reservation.timeSlotId,
        {
            $inc: {
                available: reservation.quantity
            }
        },
        {
            returnDocument: "after"
        }
    );

    reservation.status = "CANCELLED";

    await reservation.save();

    console.log("Reservation cancelled");

    return {
        reservation,
        slot
    };
};