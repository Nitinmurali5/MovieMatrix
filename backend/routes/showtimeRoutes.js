const express = require('express');
const router = express.Router();
const Showtime = require('../models/Showtime');

// @desc    Get all showtimes
// @route   GET /api/showtimes
router.get('/', async (req, res) => {
  try {
    const showtimes = await Showtime.find().populate('movie').populate('theater');
    res.json(showtimes);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// @desc    Get showtimes for a specific movie
// @route   GET /api/showtimes/movie/:movieId
router.get('/movie/:movieId', async (req, res) => {
  try {
    console.log(`Fetching showtimes for Movie ID: ${req.params.movieId}`);
    const showtimes = await Showtime.find({ movie: req.params.movieId }).populate('movie').populate('theater');
    console.log(`Found ${showtimes.length} showtimes`);
    res.json(showtimes);
  } catch (err) {
    console.error('Error fetching showtimes by movie:', err);
    res.status(500).json({ message: err.message });
  }
});

// @desc    Get a single showtime by ID
// @route   GET /api/showtimes/:id
router.get('/:id', async (req, res) => {
  try {
    const showtime = await Showtime.findById(req.params.id).populate('movie').populate('theater');
    if (!showtime) return res.status(404).json({ message: 'Showtime not found' });
    res.json(showtime);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
