const TimeSlot = require("../models/TimeSlot");
const { getIO } = require("../config/socket");
/*
|--------------------------------------------------------------------------
| Dashboard
|--------------------------------------------------------------------------
*/

exports.getAdminDashboard = async (req, res) => {
    try {

        const totalSlots = await TimeSlot.countDocuments();

        const totalCapacity = await TimeSlot.aggregate([
            {
                $group: {
                    _id: null,
                    total: { $sum: "$capacity" }
                }
            }
        ]);

        const availableTickets = await TimeSlot.aggregate([
            {
                $group: {
                    _id: null,
                    total: { $sum: "$available" }
                }
            }
        ]);

        res.json({
            success: true,
            data: {
                totalSlots,
                totalCapacity: totalCapacity[0]?.total || 0,
                availableTickets: availableTickets[0]?.total || 0,
            },
        });

    } catch (err) {

        res.status(500).json({
            success: false,
            message: err.message,
        });

    }
};

/*
|--------------------------------------------------------------------------
| Get All Slots
|--------------------------------------------------------------------------
*/

exports.getTimeSlots = async (req, res) => {

    try {

        const slots = await TimeSlot.find().sort({
            date: 1,
            time: 1,
        });

        res.json({
            success: true,
            data: slots,
        });

    } catch (err) {

        res.status(500).json({
            success: false,
            message: err.message,
        });

    }

};

/*
|--------------------------------------------------------------------------
| Create Slot
|--------------------------------------------------------------------------
*/

exports.createTimeSlot = async (req, res) => {

    try {

        const {
            siteName,
            date,
            time,
            capacity,
        } = req.body;

        const slot = await TimeSlot.create({
            siteName,
            date,
            time,
            capacity,
            available: capacity,
        });

        // Socket Update
        const io = getIO();

        if (io) {
            io.emit("timeslot-created", slot);
        }

        res.status(201).json({
            success: true,
            data: slot,
        });

    } catch (err) {

        res.status(500).json({
            success: false,
            message: err.message,
        });

    }

};

/*
|--------------------------------------------------------------------------
| Delete Slot
|--------------------------------------------------------------------------
*/

exports.deleteTimeSlot = async (req, res) => {

    try {

        const slot = await TimeSlot.findById(req.params.id);

        if (!slot) {
            return res.status(404).json({
                success: false,
                message: "Slot not found",
            });
        }

        await TimeSlot.findByIdAndDelete(req.params.id);

        // Socket Update
        const io = getIO();

        if (io) {
            io.emit("timeslot-deleted", {
                slotId: slot._id,
            });
        }

        res.json({
            success: true,
            message: "Time slot deleted",
        });

    } catch (err) {

        res.status(500).json({
            success: false,
            message: err.message,
        });

    }

};

const Reservation = require("../models/Reservation");

exports.getAllReservations = async (req, res) => {

    try {

        const reservations = await Reservation.find()

            .populate("userId", "name email")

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