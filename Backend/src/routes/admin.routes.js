const express = require("express");

const auth = require("../middleware/auth");
const authorize = require("../middleware/authorize");

const {
    getAdminDashboard,
    getTimeSlots,
    createTimeSlot,
    deleteTimeSlot,
    getAllReservations,
} = require("../controllers/admin.controller");

const router = express.Router();

router.get("/dashboard", getAdminDashboard);

router.get("/timeslots", getTimeSlots);

router.post("/timeslots", createTimeSlot);

router.delete("/timeslots/:id", deleteTimeSlot);

router.get(
    "/reservations",
    auth,
    authorize("admin"),
    getAllReservations
);

module.exports = router;