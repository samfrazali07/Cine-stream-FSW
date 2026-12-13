const express = require('express');
const {
  createUser,
  getUsers,
  getUserById,
  replaceUser,
  patchUser,
  deleteUser,
} = require('../controllers/userController');

const router = express.Router();

router.get('/', getUsers);
router.post('/', createUser);
router.get('/:id', getUserById);
router.put('/:id', replaceUser);
router.patch('/:id', patchUser);
router.delete('/:id', deleteUser);

module.exports = router;
