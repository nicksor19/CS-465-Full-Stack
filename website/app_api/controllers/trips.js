const Trip = require('../models/travlr');

const tripsList = async (req, res) => {
    try {
        const trips = await Trip.find({});
        return res.status(200).json(trips);
    } catch (err) {
        return res.status(500).json({
            message: 'Database error'
        });
    }
};

const tripsFindByCode = async (req, res) => {
    try {
        const trips = await Trip.find({
            code: req.params.tripCode
        });

        if (trips.length === 0) {
            return res.status(404).json({
                message: 'Trip not found'
            });
        }

        return res.status(200).json(trips[0]);
    } catch (err) {
        return res.status(500).json({
            message: 'Database error'
        });
    }
};

module.exports = {
    tripsList,
    tripsFindByCode
};
