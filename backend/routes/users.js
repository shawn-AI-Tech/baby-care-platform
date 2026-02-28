const express = require('express');
const router = express.Router();
const { getUsers, getUserById, updateUser, changePassword } = require('../controllers/userController');
const auth = require('../middlewares/auth');

router.get('/', auth, getUsers);
router.get('/:id', auth, getUserById);
router.put('/:id', auth, updateUser);
router.put('/:id/change-password', auth, changePassword);

module.exports = router;