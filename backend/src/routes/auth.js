const express = require('express');
const { register, login } = require('../controllers/authController');

const router = express.Router();

/**
 * POST /api/auth/register
 * body: { name, email, password, phone }
 */
router.post('/register', register);

/**
 * POST /api/auth/login
 * body: { email, password }
 */
router.post('/login', login);

module.exports = router;
