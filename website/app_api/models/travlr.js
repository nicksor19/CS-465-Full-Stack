const mongoose = require('mongoose');

const tripSchema = new mongoose.Schema({
    code: { type: String, required: true, index: true },
    name: { type: String, required: true },
    length: String,
    start: Date,
    resort: String,
    perPerson: String,
    image: String,
    description: String
});

module.exports = mongoose.model('trips', tripSchema);
