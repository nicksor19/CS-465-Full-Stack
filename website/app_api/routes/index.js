const express = require('express');
const router = express.Router();
const trips = require('../controllers/trips');
const auth = require('../controllers/authentication');

router.post('/register', auth.register);
router.post('/login', auth.login);

router.route('/trips')
    .get(trips.tripsList)
    .post(auth.authenticate, trips.tripsAddTrip);

router.route('/trips/:tripCode')
    .get(trips.tripsFindByCode)
    .put(auth.authenticate, trips.tripsUpdateTrip)
    .delete(auth.authenticate, trips.tripsDeleteTrip);

module.exports = router;
