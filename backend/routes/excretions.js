const express = require('express');
const router = express.Router();
const { getExcretions, createExcretion, getExcretionById, updateExcretion, deleteExcretion, getExcretionsByBabyId } = require('../controllers/excretionController');
const auth = require('../middlewares/auth');

router.get('/', auth, getExcretions);
router.post('/', auth, createExcretion);
router.get('/:id', auth, getExcretionById);
router.put('/:id', auth, updateExcretion);
router.delete('/:id', auth, deleteExcretion);
router.get('/baby/:babyId', auth, getExcretionsByBabyId);

module.exports = router;