const mongoose = require('mongoose');
const Showtime = require('./models/Showtime');
require('dotenv').config();

const resetSeats = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/moviematrix');
    console.log('Connected to MongoDB');

    const showtimes = await Showtime.find({});
    console.log(`Found ${showtimes.length} showtimes to reset.`);

    for (const st of showtimes) {
      st.seats.forEach(seat => {
        seat.status = 'available';
      });
      await st.save();
    }

    console.log('All seats have been reset to available.');
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

resetSeats();
