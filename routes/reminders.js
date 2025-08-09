const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Reminder = require('../models/reminder');

// @route   GET api/reminders
// @desc    Get all reminders for a user
// @access  Private
router.get('/', auth, async (req, res) => {
    try {
        const reminders = await Reminder.find({ user: req.user.id }).sort({ date: -1 });
        res.json(reminders);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   POST api/reminders
// @desc    Add a new reminder
// @access  Private
router.post('/', auth, async (req, res) => {
    const { title, description, date } = req.body;

    // Basic validation
    if (!title || !date) {
        return res.status(400).json({ msg: 'Please provide a title and a date.' });
    }

    try {
        const newReminder = new Reminder({
            user: req.user.id,
            title,
            description,
            date,
        });

        const reminder = await newReminder.save();
        res.json(reminder);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

module.exports = router;
