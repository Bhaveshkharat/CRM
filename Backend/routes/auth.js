const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');


router.post('/register', async (req, res) => {
try {
const { name, email, password } = req.body;
if (!name || !email || !password) {
return res.status(400).json({ msg: 'All fields required' });
}


const exists = await User.findOne({ email });
if (exists) return res.status(400).json({ msg: 'User exists' });


const hashed = await bcrypt.hash(password, 10);
await User.create({ name, email, password: hashed });


res.status(201).json({ msg: 'Registered successfully' });
} catch (err) {
res.status(500).json({ msg: 'Server error' });
}
});




router.post('/login', async (req, res) => {
try {
const { email, password } = req.body;
const user = await User.findOne({ email });
if (!user) return res.status(400).json({ msg: 'Invalid credentials' });


const match = await bcrypt.compare(password, user.password);
if (!match) return res.status(400).json({ msg: 'Invalid credentials' });


const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1d' });
res.json({ token });
} catch (err) {
res.status(500).json({ msg: 'Server error' });
}
});


module.exports = router;