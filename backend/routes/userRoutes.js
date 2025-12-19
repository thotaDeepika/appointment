const express = require('express');
const router = express.Router();
const User = require('../models/User'); // Assuming User model is created in models/User.js

// POST /api/v1/user/register
router.post('/register', async (req, res) => {
  const { name, email, password, role, specialization } = req.body;
  
  try {
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({ success: false, message: 'User already exists' });
    }

    const newUser = new User({ name, email, password, role, specialization, isDoctor: role === 'doctor' });
    await newUser.save();

    res.status(201).json({ success: true, message: 'User registered successfully' });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Server error', error: err.message });
  }
});




// Login Route
router.post('/login', async (req, res) => {
    const { email, password } = req.body;
  
    try {
      const user = await User.findOne({ email });
  
      if (!user) {
        return res.status(404).json({ success: false, message: 'User not found' });
      }
  
      if (user.password !== password) {
        return res.status(401).json({ success: false, message: 'Invalid password' });
      }
  
      res.status(200).json({ success: true, message: 'Login successful', userId: user._id, user });
    } catch (error) {
      console.error(error);
      res.status(500).json({ success: false, message: 'Server Error' });
    }
  });

// GET /api/v1/user/doctors
router.get('/doctors', async (req, res) => {
    try {
        const doctors = await User.find({ role: 'doctor' });
        res.status(200).json({ success: true, data: doctors });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: 'Server Error' });
    }
});
  
module.exports = router;
