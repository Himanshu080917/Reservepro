const bookingQueue = require("../queue/booking.queue");

exports.bookTicket = async (req, res) => {

    try {

        const { timeSlotId, quantity } = req.body;

        if (!timeSlotId || !quantity) {

            return res.status(400).json({

                success: false,

                message: "Missing required fields"

            });

        }

        await bookingQueue.add("booking", {

            userId: req.user._id.toString(),

            timeSlotId,

            quantity

        });

        res.status(202).json({
    success: true,
    message: "Booking is being processed..."
});

    } catch (err) {

        res.status(500).json({

            success: false,

            message: err.message

        });

    }

};

const Reservation = require("../models/Reservation");
const bookingService = require("../services/booking.service");
const { getIO } = require("../config/socket");

exports.getMyReservations = async (req, res) => {

    try {

        const reservations = await Reservation.find({

            userId: req.user._id

        })
        .populate("timeSlotId")
        .sort({ createdAt: -1 });

        res.json({

    success: true,

    data: reservations

});

    } catch (err) {

        res.status(500).json({

            success: false,

            message: err.message

        });

    }

};

exports.cancelReservation = async (req, res) => {

    try {

        const result = await bookingService.cancelReservation(

            req.params.reservationId,

            req.user._id

        );

        // Notify dashboard
        const io = getIO();

        io.emit("capacity-update", {
    slotId: result.slot._id,
    remaining: result.slot.available
});

io.emit("reservation-cancelled", {
    reservationId: result.reservation._id
});

        res.json({

            success: true,

            message: "Reservation Cancelled"

        });

    } catch (err) {

        res.status(400).json({

            success: false,

            message: err.message

        });

    }

};
