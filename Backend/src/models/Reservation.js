const mongoose = require("mongoose");

const reservationSchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
            index: true,
        },

        timeSlotId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "TimeSlot",
            required: true,
            index: true,
        },

        quantity: {
            type: Number,
            required: true,
            min: 1,
        },

        status: {
            type: String,
            enum: ["ACTIVE", "CANCELLED"],
            default: "ACTIVE",
        },
    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model("Reservation", reservationSchema);