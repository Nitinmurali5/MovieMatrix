const mongoose = require('mongoose');
const Movie = require('./models/Movie');
require('dotenv').config();

const updateDune = async () => {
  try {
    const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/moviematrix';
    await mongoose.connect(uri);
    console.log('Connected to MongoDB');

    const dunePosterUrl = 'https://th.bing.com/th/id/OIP.OD9qXbI1DQDLUwWTpjRUagHaK-?w=115&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3';

    // Update Dune: Part Two if it exists, otherwise create it
    const result = await Movie.updateOne(
      { title: { $regex: /Dune: Part Two/i } },
      { 
        $set: { 
          posterUrl: dunePosterUrl,
          genre: 'Sci-Fi / Action',
          durationMins: 166
        } 
      },
      { upsert: true }
    );

    if (result.upsertedCount > 0) {
      console.log('Created new movie: Dune: Part Two');
    } else {
      console.log('Updated existing movie: Dune: Part Two');
    }

    process.exit(0);
  } catch (err) {
    console.error('Error updating movie:', err);
    process.exit(1);
  }
};

updateDune();
