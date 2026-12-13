const assert = require('node:assert/strict');
const { once } = require('node:events');
const express = require('express');
const { after, before, test } = require('node:test');
const Review = require('../models/Review');
const reviewRoutes = require('../routes/reviewRoutes');

let server;
let baseUrl;

before(async () => {
  const app = express();
  app.use(express.json());
  app.use('/api/reviews', reviewRoutes);
  server = app.listen(0, '127.0.0.1');
  await once(server, 'listening');
  baseUrl = `http://127.0.0.1:${server.address().port}/api/reviews`;
});

after(async () => {
  if (server) {
    server.close();
    await once(server, 'close');
  }
});

test('GET /api/reviews returns all reviews', async (t) => {
  const reviews = [{ _id: 'review-id', imdbID: 'tt0133093', rating: 9 }];
  const originalFind = Review.find;
  Review.find = () => ({ sort: async () => reviews });
  t.after(() => {
    Review.find = originalFind;
  });

  const response = await fetch(baseUrl);
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), reviews);
});

test('POST /api/reviews validates and creates a review', async (t) => {
  const originalCreate = Review.create;
  Review.create = async (fields) => {
    const review = new Review(fields);
    await review.validate();
    return review;
  };
  t.after(() => {
    Review.create = originalCreate;
  });

  const response = await fetch(baseUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      imdbID: 'tt0133093',
      movieTitle: 'The Matrix',
      reviewerName: 'Alex',
      rating: 9,
      comment: 'A classic.',
    }),
  });
  const body = await response.json();

  assert.equal(response.status, 201);
  assert.equal(body.imdbID, 'tt0133093');
  assert.equal(body.movieTitle, 'The Matrix');
  assert.equal(body.rating, 9);
});

test('POST /api/reviews returns 400 for invalid review data', async (t) => {
  const originalCreate = Review.create;
  Review.create = async (fields) => {
    const review = new Review(fields);
    await review.validate();
    return review;
  };
  t.after(() => {
    Review.create = originalCreate;
  });

  const response = await fetch(baseUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ imdbID: 'invalid', rating: 12 }),
  });

  assert.equal(response.status, 400);
  assert.match((await response.json()).message, /required|valid movie ID|at least|cannot exceed/i);
});

test('DELETE /api/reviews/:id removes an existing review', async (t) => {
  const originalDelete = Review.findByIdAndDelete;
  const deletedReview = { _id: '507f1f77bcf86cd799439011', imdbID: 'tt0133093' };
  Review.findByIdAndDelete = async () => deletedReview;
  t.after(() => {
    Review.findByIdAndDelete = originalDelete;
  });

  const response = await fetch(`${baseUrl}/${deletedReview._id}`, { method: 'DELETE' });
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { message: 'Review deleted', review: deletedReview });
});

test('DELETE /api/reviews/:id rejects malformed and unknown IDs', async (t) => {
  const originalDelete = Review.findByIdAndDelete;
  Review.findByIdAndDelete = async () => null;
  t.after(() => {
    Review.findByIdAndDelete = originalDelete;
  });

  const invalidResponse = await fetch(`${baseUrl}/not-an-object-id`, { method: 'DELETE' });
  assert.equal(invalidResponse.status, 400);

  const missingResponse = await fetch(`${baseUrl}/507f1f77bcf86cd799439011`, {
    method: 'DELETE',
  });
  assert.equal(missingResponse.status, 404);
});
