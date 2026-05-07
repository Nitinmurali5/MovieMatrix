const mongoose = require('mongoose');

const movieSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String },
  durationMins: { type: Number, required: true },
  genre: { type: String },
  posterUrl: { type: String },
  releaseDate: { type: Date },
  spotifyPlaylistUrl: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Movie', movieSchema);
