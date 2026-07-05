const mongoose = require("mongoose");

const timeSlotSchema = new mongoose.Schema(
    {
        siteName: {
            type: String,
            required: true,
        },

        date: {
            type: String,
            required: true,
        },

        time: {
            type: String,
            required: true,
        },

        capacity: {
            type: Number,
            required: true,
        },

        available: {
            type: Number,
            required: true,
        },
    },
    {
        timestamps: true,
    }
);

// Prevent duplicate slots
timeSlotSchema.index(
    {
        siteName: 1,
        date: 1,
        time: 1,
    },
    {
        unique: true,
    }
);

module.exports = mongoose.model("TimeSlot", timeSlotSchema);