const mongoose = require('mongoose');

// Movie Schema
const movieSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Movie title is required'],
    trim: true
  },
  image: {
    type: String,
    required: [true, 'Movie image URL is required']
  },
  locations: {
    type: [String],
    required: [true, 'At least one location is required'],
    validate: {
      validator: function(locations) {
        return locations && locations.length > 0;
      },
      message: 'Movie must have at least one location'
    }
  },
  timings: [{
    location: {
      type: String,
      required: true
    },
    times: [{
      type: String,
      required: true
    }]
  }]
}, {
  timestamps: true
});

module.exports = mongoose.model('Movie', movieSchema);

