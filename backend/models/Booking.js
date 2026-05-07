const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  userId: { type: String, required: true },
  showtimeId: { type: mongoose.Schema.Types.ObjectId, ref: 'Showtime', required: false },
  seats: [{ type: String }],
  totalAmount: { type: Number, required: true },
  snacks: [
    {
      name: { type: String, required: true },
      quantity: { type: Number, required: true },
      price: { type: Number, required: true }
    }
  ],
  type: { type: String, enum: ['movie', 'lounge'], default: 'movie' },
  date: { type: Date },
  status: { type: String, enum: ['pending', 'completed', 'failed'], default: 'completed' },
  paymentId: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Booking', bookingSchema);
