const express = require('express');
const router = express.Router();
const { getCleanings, createCleaning, getCleaningById, updateCleaning, deleteCleaning, getCleaningsByBabyId } = require('../controllers/cleaningController');
const auth = require('../middlewares/auth');

router.get('/', auth, getCleanings);
router.post('/', auth, createCleaning);
router.get('/:id', auth, getCleaningById);
router.put('/:id', auth, updateCleaning);
router.delete('/:id', auth, deleteCleaning);
router.get('/baby/:babyId', auth, getCleaningsByBabyId);

module.exports = router;