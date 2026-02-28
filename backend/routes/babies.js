const express = require('express');
const router = express.Router();
const { getBabies, createBaby, getBabyById, updateBaby, deleteBaby } = require('../controllers/babyController');
const auth = require('../middlewares/auth');

router.get('/', auth, getBabies);
router.post('/', auth, createBaby);
router.get('/:id', auth, getBabyById);
router.put('/:id', auth, updateBaby);
router.delete('/:id', auth, deleteBaby);

module.exports = router;