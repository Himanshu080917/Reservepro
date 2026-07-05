require("dotenv").config();

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const User = require("../models/User");
const TimeSlot = require("../models/TimeSlot");

async function seed() {

    try {

        await mongoose.connect(process.env.MONGO_URI);

        console.log("MongoDB Connected");

        await User.deleteMany({});
        await TimeSlot.deleteMany({});

        const password = await bcrypt.hash("123456", 10);

        const admin = await User.create({
            name: "Admin",
            email: "admin@test.com",
            password,
            role: "admin"
        });

        await User.create([
            {
                name: "User One",
                email: "user1@test.com",
                password,
                role: "user"
            },
            {
                name: "User Two",
                email: "user2@test.com",
                password,
                role: "user"
            }
        ]);

        await TimeSlot.create([
            {
                siteName: "Taj Mahal",
                date: "2026-07-10",
                time: "09:00 AM",
                capacity: 100,
                available: 100
            },
            {
                siteName: "Red Fort",
                date: "2026-07-10",
                time: "11:00 AM",
                capacity: 50,
                available: 50
            }
        ]);

        console.log("Seed Completed");

        process.exit();

    } catch (err) {

        console.error(err);

        process.exit(1);

    }

}

seed();