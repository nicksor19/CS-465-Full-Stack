const mongoose = require('mongoose');
const Trip = require('./travlr');
const trips = require('../../app_server/models/trips.json');

async function seedDatabase() {
    try {
        await mongoose.connect('mongodb://127.0.0.1:27017/travlr');
        await Trip.insertMany(trips);
        console.log('Database seeded successfully');
    } catch (err) {
        console.error(err);
        process.exitCode = 1;
    } finally {
        await mongoose.disconnect();
    }
}

seedDatabase();
