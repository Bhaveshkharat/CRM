const express = require('express');
const router = express.Router();
const Lead = require('../models/Lead');
const auth = require('../middleware/auth');

// Create a new lead
router.post('/', auth, async (req, res) => {
  const lead = await Lead.create({ ...req.body, createdBy: req.user.id });
  res.json(lead);
});

// Get all leads for the logged-in user
router.get('/', auth, async (req, res) => {
  const leads = await Lead.find({ createdBy: req.user.id });
  res.json(leads);
});

// Update a lead
router.put('/:id', auth, async (req, res) => {
  const lead = await Lead.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(lead);
});

module.exports = router;