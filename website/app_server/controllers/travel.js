const tripsEndpoint = 'http://localhost:3000/api/trips';

const travel = async (req, res, next) => {
    try {
        const response = await fetch(tripsEndpoint);

        if (!response.ok) {
            throw new Error(`API returned ${response.status}`);
        }

        const trips = await response.json();

        res.render('travel', {
            title: 'Travlr Getaways',
            trips: trips
        });
    } catch (err) {
        next(err);
    }
};

module.exports = {
    travel
};
