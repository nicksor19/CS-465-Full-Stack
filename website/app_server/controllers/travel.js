const trips = require('../models/trips.json');

const travel = (req, res) => {
  res.render('travel', {
    title: 'Travlr Getaways - Travel',
    page: 'travel',
    isTravel: true,
    trips: trips
  });
};

module.exports = { travel };
