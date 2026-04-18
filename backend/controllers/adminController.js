const Event = require("../models/Event");
const Escrow = require("../models/Escrow");

exports.approveEvent = async (req, res) => {
  const event = await Event.findById(req.params.id);
  event.status = "approved";
  await event.save();
  res.json(event);
};

exports.releasePayment = async (req, res) => {
  const escrow = await Escrow.findOne({ event: req.params.eventId });
  escrow.isReleased = true;
  await escrow.save();
  res.json({ message: "Payment Released" });
};