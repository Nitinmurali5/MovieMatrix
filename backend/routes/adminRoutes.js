const express = require('express');
const router = express.Router();
const Movie = require('../models/Movie');
const Theater = require('../models/Theater');
const Showtime = require('../models/Showtime');
const { protect, admin } = require('../middleware/authMiddleware');

// @desc    Add a new movie
// @route   POST /api/admin/movies
router.post('/movies', protect, admin, async (req, res) => {
  try {
    const movie = await Movie.create(req.body);
    res.status(201).json(movie);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// @desc    Get all movies
// @route   GET /api/admin/movies
router.get('/movies', async (req, res) => {
  const movies = await Movie.find({});
  res.json(movies);
});

// @desc    Delete a movie
// @route   DELETE /api/admin/movies/:id
router.delete('/movies/:id', protect, admin, async (req, res) => {
  try {
    await Movie.findByIdAndDelete(req.params.id);
    res.json({ message: 'Movie removed' });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// @desc    Add a new theater with screens
// @route   POST /api/admin/theaters
router.post('/theaters', protect, admin, async (req, res) => {
  try {
    const theater = await Theater.create(req.body);
    res.status(201).json(theater);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// @desc    Get all theaters
// @route   GET /api/admin/theaters
router.get('/theaters', async (req, res) => {
  const theaters = await Theater.find({});
  res.json(theaters);
});

// @desc    Delete a theater
// @route   DELETE /api/admin/theaters/:id
router.delete('/theaters/:id', protect, admin, async (req, res) => {
  try {
    await Theater.findByIdAndDelete(req.params.id);
    res.json({ message: 'Theater removed' });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// @desc    Add a new showtime
// @route   POST /api/admin/showtimes
router.post('/showtimes', protect, admin, async (req, res) => {
  try {
    const { movie, theater, screenId, time, price } = req.body;
    
    // Generate 60 seats layout
    const seats = Array.from({ length: 60 }).map((_, i) => ({
      id: `${String.fromCharCode(65 + Math.floor(i / 10))}${i % 10 + 1}`,
      x: i % 10,
      y: Math.floor(i / 10),
      status: 'available'
    }));

    const showtime = await Showtime.create({
      movie,
      theater,
      screenId,
      time,
      price,
      seats
    });

    res.status(201).json(showtime);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// @desc    Delete a showtime
// @route   DELETE /api/admin/showtimes/:id
router.delete('/showtimes/:id', protect, admin, async (req, res) => {
  try {
    await Showtime.findByIdAndDelete(req.params.id);
    res.json({ message: 'Showtime removed' });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;
