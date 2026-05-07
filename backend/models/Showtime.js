const mongoose = require('mongoose');

const seatSchema = new mongoose.Schema({
  id: { type: String, required: true }, // e.g. A1, A2
  x: { type: Number, required: true },
  y: { type: Number, required: true },
  status: { type: String, enum: ['available', 'occupied', 'selected'], default: 'available' }
});

const showtimeSchema = new mongoose.Schema({
  movie: { type: mongoose.Schema.Types.ObjectId, ref: 'Movie', required: true },
  theater: { type: mongoose.Schema.Types.ObjectId, ref: 'Theater', required: true },
  screenId: { type: mongoose.Schema.Types.ObjectId, required: true },
  time: { type: Date, required: true },
  price: { type: Number, required: true },
  seats: [seatSchema]
}, { timestamps: true });

module.exports = mongoose.model('Showtime', showtimeSchema);
