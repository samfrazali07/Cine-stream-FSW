import { API_URL } from '../utils/constants';

const REVIEWS_URL = `${API_URL.replace(/\/+$/, '')}/api/reviews`;

const request = async (url, options) => {
  const response = await fetch(url, options);
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || `Review request failed (${response.status})`);
  }

  return data;
};

export function getReviews() {
  return request(REVIEWS_URL);
}

export function createReview(review) {
  return request(REVIEWS_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(review),
  });
}

export function deleteReview(id) {
  return request(`${REVIEWS_URL}/${encodeURIComponent(id)}`, { method: 'DELETE' });
}
