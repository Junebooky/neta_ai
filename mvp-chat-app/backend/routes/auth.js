const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const supabase = require('../utils/supabaseClient'); // Adjusted path
const router = express.Router();

// /api/auth/signup
router.post('/signup', async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required.' });
  }

  try {
    // Hash the password
    const saltRounds = 10;
    const password_hash = await bcrypt.hash(password, saltRounds);

    // Insert user into Supabase
    // Assumes a 'users' table with 'email' and 'password_hash' columns
    const { data, error } = await supabase
      .from('users')
      .insert([{ email, password_hash }]);

    if (error) {
      console.error('Supabase signup error:', error);
      // Check for unique constraint violation (user already exists)
      if (error.code === '23505') { // PostgreSQL unique violation error code
        return res.status(409).json({ error: 'User with this email already exists.' });
      }
      return res.status(500).json({ error: 'Error signing up user.' });
    }

    // In a real app, you might want to send a confirmation email
    // For now, just return a success message
    res.status(201).json({ message: 'User created successfully.' });

  } catch (err) {
    console.error('Signup error:', err);
    res.status(500).json({ error: 'Internal server error during signup.' });
  }
});

// /api/auth/login
router.post('/login', async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required.' });
  }

  try {
    // Retrieve user from Supabase
    const { data: users, error: fetchError } = await supabase
      .from('users')
      .select('id, email, password_hash')
      .eq('email', email)
      .single(); // Use .single() if email is unique and you expect one user

    if (fetchError || !users) {
      console.error('Supabase login error or user not found:', fetchError);
      return res.status(401).json({ error: 'Invalid credentials or user not found.' });
    }

    const user = users;

    // Compare password
    const validPassword = await bcrypt.compare(password, user.password_hash);
    if (!validPassword) {
      return res.status(401).json({ error: 'Invalid credentials.' });
    }

    // Generate JWT token
    const jwtSecret = process.env.JWT_SECRET;
    if (!jwtSecret) {
      console.error('JWT_SECRET is not defined. Check your .env file.');
      return res.status(500).json({ error: 'Internal server error: JWT configuration missing.' });
    }

    const token = jwt.sign(
      { userId: user.id, email: user.email },
      jwtSecret,
      { expiresIn: '1h' } // Token expires in 1 hour
    );

    res.status(200).json({ token });

  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ error: 'Internal server error during login.' });
  }
});

module.exports = router;
