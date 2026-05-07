const mongoose = require('mongoose');

const screenSchema = new mongoose.Schema({
  name: { type: String, required: true }, // e.g. "IMAX 01"
  capacity: { type: Number, required: true }
});

const theaterSchema = new mongoose.Schema({
  name: { type: String, required: true },
  location: { type: String },
  screens: [screenSchema]
}, { timestamps: true });

module.exports = mongoose.model('Theater', theaterSchema);
