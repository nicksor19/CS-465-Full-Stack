const Trip = require('../models/travlr');

const handle = fn => async (req, res) => {
    try {
        await fn(req, res);
    } catch (err) {
        res.status(400).json({error: err.message});
    }
};

exports.tripsList = handle(async (req, res) => {
    res.json(await Trip.find({}));
});

exports.tripsFindByCode = handle(async (req, res) => {
    const trip = await Trip.findOne({code: req.params.tripCode});
    if (!trip) return res.sendStatus(404);
    res.json(trip);
});

exports.tripsAddTrip = handle(async (req, res) => {
    res.status(201).json(await Trip.create(req.body));
});

exports.tripsUpdateTrip = handle(async (req, res) => {
    const data = {...req.body};
    delete data._id;
    delete data.__v;
    const trip = await Trip.findOneAndUpdate(
        {code: req.params.tripCode},
        data,
        {new: true, runValidators: true}
    );
    if (!trip) return res.sendStatus(404);
    res.json(trip);
});

exports.tripsDeleteTrip = handle(async (req, res) => {
    const trip = await Trip.findOneAndDelete({
        code: req.params.tripCode
    });
    if (!trip) return res.sendStatus(404);
    res.sendStatus(204);
});
