const express = require('express');
const router = express.Router();
const { getMassages, createMassage, getMassageById, updateMassage, deleteMassage, getMassagesByBabyId } = require('../controllers/massageController');
const auth = require('../middlewares/auth');

router.get('/', auth, getMassages);
router.post('/', auth, createMassage);
router.get('/:id', auth, getMassageById);
router.put('/:id', auth, updateMassage);
router.delete('/:id', auth, deleteMassage);
router.get('/baby/:babyId', auth, getMassagesByBabyId);

module.exports = router;