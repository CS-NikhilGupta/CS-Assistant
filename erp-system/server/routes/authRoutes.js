const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const { authMiddleware, isAdmin } = require('../middleware/authMiddleware');

router.post('/login', authController.login);
// Register route - initially open, but typically should be protected or removed in prod
router.post('/register', authController.register);

// Route to check auth status
router.get('/me', authMiddleware, (req, res) => {
  res.json({ user: req.user });
});

module.exports = router;
