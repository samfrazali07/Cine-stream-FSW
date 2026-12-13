const express = require('express');
const {
  createPost,
  getPosts,
  getPostById,
  replacePost,
  patchPost,
  deletePost,
} = require('../controllers/postController');
const upload = require('../config/cloudinary');

const router = express.Router();

router.get('/', getPosts);
router.post('/', upload.single('image'), createPost);
router.get('/:id', getPostById);
router.put('/:id', upload.single('image'), replacePost);
router.patch('/:id', upload.single('image'), patchPost);
router.delete('/:id', deletePost);

module.exports = router;
