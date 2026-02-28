const express = require('express');
const router = express.Router();
const { getFeedings, createFeeding, getFeedingById, updateFeeding, deleteFeeding, getFeedingsByBabyId } = require('../controllers/feedingController');
const auth = require('../middlewares/auth');

router.get('/', auth, getFeedings);
router.post('/', auth, createFeeding);
router.get('/:id', auth, getFeedingById);
router.put('/:id', auth, updateFeeding);
router.delete('/:id', auth, deleteFeeding);
router.get('/baby/:babyId', auth, getFeedingsByBabyId);

module.exports = router;