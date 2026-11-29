const express = require('express');

const {
    registerUser,
    loginUser,
    getCurrentUser,
    logoutUser,
} = require('../controllers/auth.controller');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/register', registerUser);
router.post('/login', loginUser);
router.get('/current', authMiddleware, getCurrentUser);
router.post('/logout', logoutUser);

module.exports = router;