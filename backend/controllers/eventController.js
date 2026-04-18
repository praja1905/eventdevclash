const Event = require("../models/Event");

exports.createEvent = async (req, res) => {
  const event = await Event.create({
    ...req.body,
    organizer: req.user.id,
  });
  res.json(event);
};

exports.getEvents = async (req, res) => {
  const events = await Event.find({ status: "approved" }).populate("organizer");
  res.json(events);
};