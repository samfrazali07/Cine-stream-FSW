const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema(
  {
    imdbID: {
      type: String,
      required: [true, 'IMDb ID is required'],
      trim: true,
      match: [/^tt\d{7,10}$/, 'IMDb ID must be a valid movie ID'],
    },
    movieTitle: {
      type: String,
      required: [true, 'Movie title is required'],
      trim: true,
      maxlength: [200, 'Movie title cannot exceed 200 characters'],
    },
    reviewerName: {
      type: String,
      required: [true, 'Reviewer name is required'],
      trim: true,
      maxlength: [100, 'Reviewer name cannot exceed 100 characters'],
    },
    rating: {
      type: Number,
      required: [true, 'Rating is required'],
      min: [1, 'Rating must be at least 1'],
      max: [10, 'Rating cannot exceed 10'],
      validate: {
        validator: Number.isInteger,
        message: 'Rating must be a whole number',
      },
    },
    comment: {
      type: String,
      required: [true, 'Review comment is required'],
      trim: true,
      maxlength: [2000, 'Review comment cannot exceed 2000 characters'],
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Review', reviewSchema);
