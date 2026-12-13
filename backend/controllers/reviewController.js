const mongoose = require('mongoose');
const Review = require('../models/Review');
const handleApiError = require('./handleApiError');

const getReviews = async (req, res) => {
  try {
    const reviews = await Review.find().sort({ createdAt: -1 });
    return res.status(200).json(reviews);
  } catch (error) {
    return handleApiError(res, error, 'retrieve', 'reviews');
  }
};

const createReview = async (req, res) => {
  try {
    const { imdbID, movieTitle, reviewerName, rating, comment } = req.body || {};
    const review = await Review.create({
      imdbID,
      movieTitle,
      reviewerName,
      rating,
      comment,
    });
    return res.status(201).json(review);
  } catch (error) {
    return handleApiError(res, error, 'create', 'review');
  }
};

const deleteReview = async (req, res) => {
  const { id } = req.params;
  if (!mongoose.isObjectIdOrHexString(id)) {
    return res.status(400).json({ message: 'Review id must be a valid MongoDB ObjectId' });
  }

  try {
    const review = await Review.findByIdAndDelete(id);
    if (!review) {
      return res.status(404).json({ message: 'Review not found' });
    }

    return res.status(200).json({ message: 'Review deleted', review });
  } catch (error) {
    return handleApiError(res, error, 'delete', 'review');
  }
};

module.exports = { getReviews, createReview, deleteReview };
