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
// POST: /api/trips - adds a new trip
const tripsAddTrip = async (req, res) => {
    try {
        const newTrip = new Trip({
            code: req.body.code,
            name: req.body.name,
            length: req.body.length,
            start: req.body.start,
            resort: req.body.resort,
            perPerson: req.body.perPerson,
            image: req.body.image,
            description: req.body.description
        });
        const q = await newTrip.save();
        if (!q) {
            return res.status(400).json({ message: 'failed to add trip' });
        }
        return res.status(201).json(q);
    } catch (err) {
        return res.status(400).json({ message: err.message });
    }
};
// PUT: /api/trips/:tripCode - updates an existing trip
const tripsUpdateTrip = async (req, res) => {
    try {
        const q = await Trip.findOneAndUpdate(
            { 'code': req.params.tripCode },
            {
                code: req.body.code,
                name: req.body.name,
                length: req.body.length,
                start: req.body.start,
                resort: req.body.resort,
                perPerson: req.body.perPerson,
                image: req.body.image,
                description: req.body.description
            },
            {  returnDocument: 'after'  }
        ).exec();
        if (!q) {
            return res.status(404).json({ message: 'trip not found' });
        }
        return res.status(200).json(q);
    } catch (err) {
        return res.status(400).json({ message: err.message });
    }
};
// DELETE: /api/trips/:tripCode - deletes a trip
const tripsDeleteTrip = async (req, res) => {
    try {
        const q = await Trip.findOneAndDelete({ 'code': req.params.tripCode }).exec();
        if (!q) {
            return res.status(404).json({ message: 'trip not found' });
        }
        return res.status(200).json({ message: 'trip deleted' });
    } catch (err) {
        return res.status(400).json({ message: err.message });
    }
};
module.exports = { tripsList, tripsGetOne, tripsAddTrip, tripsUpdateTrip, tripsDeleteTrip };