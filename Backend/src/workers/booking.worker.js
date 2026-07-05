const { Worker } = require("bullmq");
const { redis } = require("../config/redis");
const bookingService = require("../services/booking.service");
const { getIO } = require("../config/socket");

const worker = new Worker(
    "bookingQueue",
    async (job) => {

        try {

            console.log("Worker received job:", job.data);

            const {
                userId,
                timeSlotId,
                quantity
            } = job.data;

            const result = await bookingService.createReservation(
                userId,
                timeSlotId,
                quantity
            );

            console.log("Booking Result:", result);

            const io = getIO();

if (io) {

    // Update ticket count everywhere
    io.emit("capacity-update", {
        slotId: result.slot._id,
        remaining: result.slot.available
    });

    // Update Admin Reservations instantly
    io.emit("reservation-created", {
        reservation: result.reservation
    });

    // Notify the booking user
    io.to(userId).emit("booking-success", {
        success: true,
        message: "Booking confirmed!"
    });

}

            console.log("Booking Completed");

            return result;

        } catch (err) {

            console.error("Worker Error:", err);

            throw err;

        }

    },
    {
        connection: redis()
    }
);

worker.on("completed", (job) => {

    console.log(`✅ Job ${job.id} completed`);

});

worker.on("failed", (job, err) => {

    console.log(`❌ Job ${job?.id} failed`);

    const io = getIO();

    if (io && job?.data?.userId) {

        io.to(job.data.userId).emit("booking-failed", {
            success: false,
            message:
                err.message === "Tickets sold out"
                    ? "Not enough tickets available."
                    : err.message
        });

    }

    console.error(err.message);

});

module.exports = worker;