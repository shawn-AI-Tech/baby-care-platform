const express = require('express');
const router = express.Router();
const { createSleep, getSleeps, getSleep, updateSleep, deleteSleep, getSleepsByBabyId } = require('../controllers/sleepController');

router.post('/', createSleep);
router.get('/', getSleeps);
router.get('/baby/:babyId', getSleepsByBabyId);
router.get('/:id', getSleep);
router.put('/:id', updateSleep);
router.delete('/:id', deleteSleep);

module.exports = router;