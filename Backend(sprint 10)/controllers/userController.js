const User = require('../models/User');
const handleApiError = require('./handleApiError');

const createUser = async (req, res) => {
  try {
    const { name, email } = req.body || {};
    const user = await User.create({ name, email });
    return res.status(201).json(user);
  } catch (error) {
    return handleApiError(
      res,
      error,
      'create',
      'user',
      'A user with this email already exists'
    );
  }
};

const getUsers = async (req, res) => {
  try {
    const users = await User.find();
    return res.status(200).json(users);
  } catch (error) {
    return handleApiError(res, error, 'retrieve', 'users');
  }
};

const getUserById = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    return res.status(200).json(user);
  } catch (error) {
    return handleApiError(res, error, 'retrieve', 'user');
  }
};

const updateUser = async (req, res, replace = false) => {
  const { name, email } = req.body || {};
  const updates = replace
    ? { name, email }
    : {
        ...(name !== undefined && { name }),
        ...(email !== undefined && { email }),
      };

  if (replace && (name === undefined || email === undefined)) {
    return res.status(400).json({
      message: 'Both name and email are required for a full update',
    });
  }

  if (Object.keys(updates).length === 0) {
    return res.status(400).json({
      message: 'Provide at least one field to update: name or email',
    });
  }

  try {
    const user = await User.findByIdAndUpdate(req.params.id, updates, {
      returnDocument: 'after',
      runValidators: true,
    });
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    return res.status(200).json(user);
  } catch (error) {
    return handleApiError(res, error, 'update', 'user');
  }
};

const replaceUser = (req, res) => updateUser(req, res, true);

const patchUser = (req, res) => updateUser(req, res);

const deleteUser = async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    return res.status(200).json({ message: 'User deleted', user });
  } catch (error) {
    return handleApiError(res, error, 'delete', 'user');
  }
};

module.exports = {
  createUser,
  getUsers,
  getUserById,
  replaceUser,
  patchUser,
  deleteUser,
};
