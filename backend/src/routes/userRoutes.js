const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const verifyToken = require('../middleware/authMiddleware');

router.get('/watchlist', verifyToken, userController.getWatchlist);
router.post('/watchlist', verifyToken, userController.addToWatchlist);

module.exports = router;
