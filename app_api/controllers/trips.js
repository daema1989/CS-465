const mongoose = require('mongoose');
const Trip = require('../models/travlr');

// GET: /api/trips - returns all trips
const tripsList = async (req, res) => {
    const q = await Trip
        .find({})
        .exec();

    if (!q) {
        return res.status(404).json({ message: 'trips not found' });
    }
    return res.status(200).json(q);
};

// GET: /api/trips/:tripCode - returns single trip
const tripsGetOne = async (req, res) => {
    const q = await Trip
        .find({ 'code': req.params.tripCode })
        .exec();

    if (!q) {
        return res.status(404).json({ message: 'trip not found' });
    }
    return res.status(200).json(q);
};

module.exports = { tripsList, tripsGetOne };
