const express = require('express');
const router = express.Router();
const { createReminder, getReminders, getRemindersByBabyId, getReminder, updateReminder, deleteReminder } = require('../controllers/reminderController');

router.post('/', createReminder);
router.get('/', getReminders);
router.get('/baby/:babyId', getRemindersByBabyId);
router.get('/:id', getReminder);
router.put('/:id', updateReminder);
router.delete('/:id', deleteReminder);

module.exports = router;