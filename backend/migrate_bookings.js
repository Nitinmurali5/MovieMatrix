const mongoose = require('mongoose');
const Booking = require('./models/Booking');
const User = require('./models/User');
require('dotenv').config();

const migrateBookings = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/moviematrix');
    console.log('Connected to MongoDB');

    // Find your account
    const user = await User.findOne({ email: 'muralinitin5@gmail.com' });
    if (!user) {
      console.error('User muralinitin5@gmail.com not found');
      process.exit(1);
    }

    console.log(`Found user: ${user.name} (${user._id})`);

    // Update all bookings with 'test_user_id' to your real ID
    const result = await Booking.updateMany(
      { userId: 'test_user_id' },
      { $set: { userId: user._id.toString() } }
    );

    console.log(`Successfully migrated ${result.modifiedCount} bookings to your account.`);
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

migrateBookings();
