const express = require("express");

const router = express.Router();

const bookingController = require("../controllers/booking.controller");

const auth = require("../middleware/auth");

router.post("/", auth, bookingController.bookTicket);

// NEW
router.get("/my", auth, bookingController.getMyReservations);

router.delete("/:reservationId", auth, bookingController.cancelReservation);

module.exports = router;