const express = require('express');
const router = express.Router();
const { createHealth, getHealths, getHealthsByBabyId, getHealth, updateHealth, deleteHealth } = require('../controllers/healthController');

router.post('/', createHealth);
router.get('/', getHealths);
router.get('/baby/:babyId', getHealthsByBabyId);
router.get('/:id', getHealth);
router.put('/:id', updateHealth);
router.delete('/:id', deleteHealth);

module.exports = router;