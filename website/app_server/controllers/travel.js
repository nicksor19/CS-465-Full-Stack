const Trip = require('../../app_api/models/travlr');

const travel = async (req, res, next) => {
    try {
        res.render('travel', {
            title: 'Travlr Getaways',
            trips: await Trip.find({}).lean()
        });
    } catch (err) {
        next(err);
    }
};

module.exports = {travel};
