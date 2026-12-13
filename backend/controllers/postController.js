const mongoose = require('mongoose');
const Post = require('../models/Post');
const User = require('../models/User');
const handleApiError = require('./handleApiError');

const validateAuthor = async (authorId, res) => {
  if (typeof authorId !== 'string' || !/^[a-f\d]{24}$/i.test(authorId)) {
    res.status(400).json({
      message: 'authorId must be a valid 24-character user ID',
    });
    return false;
  }

  const authorExists = await User.exists({ _id: new mongoose.Types.ObjectId(authorId) });
  if (!authorExists) {
    res.status(404).json({ message: 'Author user not found' });
    return false;
  }

  return true;
};

const createPost = async (req, res) => {
  try {
    const { title, content, authorId } = req.body || {};
    if (!(await validateAuthor(authorId, res))) {
      return;
    }

    const imageUrl = req.file ? req.file.path : undefined;

    const post = await Post.create({ title, content, authorId, imageUrl });
    return res.status(201).json(post);
  } catch (error) {
    return handleApiError(res, error, 'create', 'post');
  }
};

const getPosts = async (req, res) => {
  try {
    const posts = await Post.find();
    return res.status(200).json(posts);
  } catch (error) {
    return handleApiError(res, error, 'retrieve', 'posts');
  }
};

const getPostById = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    return res.status(200).json(post);
  } catch (error) {
    return handleApiError(res, error, 'retrieve', 'post');
  }
};

const updatePost = async (req, res, replace = false) => {
  const { title, content, authorId } = req.body || {};
  const imageUrl = req.file ? req.file.path : undefined;

  const updates = replace
    ? { title, content, authorId, imageUrl }
    : {
        ...(title !== undefined && { title }),
        ...(content !== undefined && { content }),
        ...(authorId !== undefined && { authorId }),
        ...(imageUrl !== undefined && { imageUrl }),
      };

  if (replace && (title === undefined || content === undefined || authorId === undefined)) {
    return res.status(400).json({
      message: 'Title, content, and authorId are required for a full update',
    });
  }

  if (Object.keys(updates).length === 0) {
    return res.status(400).json({
      message: 'Provide at least one field to update: title, content, or authorId',
    });
  }

  try {
    if (authorId !== undefined && !(await validateAuthor(authorId, res))) {
      return;
    }

    const post = await Post.findByIdAndUpdate(req.params.id, updates, {
      returnDocument: 'after',
      runValidators: true,
    });
    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    return res.status(200).json(post);
  } catch (error) {
    return handleApiError(res, error, 'update', 'post');
  }
};

const replacePost = (req, res) => updatePost(req, res, true);

const patchPost = (req, res) => updatePost(req, res);

const deletePost = async (req, res) => {
  try {
    const post = await Post.findByIdAndDelete(req.params.id);
    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    return res.status(200).json({ message: 'Post deleted', post });
  } catch (error) {
    return handleApiError(res, error, 'delete', 'post');
  }
};

module.exports = {
  createPost,
  getPosts,
  getPostById,
  replacePost,
  patchPost,
  deletePost,
};
