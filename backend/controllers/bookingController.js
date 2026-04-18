const Booking = require("../models/Booking");
const Escrow = require("../models/Escrow");

exports.bookEvent = async (req, res) => {
  const booking = await Booking.create({
    user: req.user.id,
    event: req.body.eventId,
    amount: req.body.amount,
  });

  let escrow = await Escrow.findOne({ event: req.body.eventId });

  if (!escrow) {
    escrow = await Escrow.create({
      event: req.body.eventId,
      totalAmount: req.body.amount,
    });
  } else {
    escrow.totalAmount += req.body.amount;
    await escrow.save();
  }

  res.json({ message: "Booked & Escrow Updated" });
};