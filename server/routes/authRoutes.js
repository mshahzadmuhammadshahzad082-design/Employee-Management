const express = require('express');
const router = express.Router();
const { register, login, verifyUser } = require('../controllers/authController');
const { verifyToken } = require('../middleware/authMiddleware');

router.post('/register', register);
router.post('/login', login);
router.get('/verify', verifyToken, verifyUser);

module.exports = router;
