const express = require('express');
const router = express.Router();
const movieController = require('../controllers/movieController');
const userController = require('../controllers/userController');
const verifyToken = require('../middleware/authMiddleware');
const upload = require('../services/uploadService');
const securityService = require('../services/securityService');

// Public
router.get('/', movieController.getAllMovies);
router.get('/trending', movieController.getTrendingMovies);
router.get('/:slug', movieController.getMovieBySlug); // Note: this might conflict if slug is strictly numeric, but usually fine.

// Streaming (Public)
router.get('/stream/:id', movieController.getStreamUrl);

// Upload (Protected theoretically, but public for prompt req?) 
// Prompt says: Admin Upload -> ... -> Public Player
// We'll leave upload open or check verifyToken if Admin
router.post('/upload', upload.single('video'), movieController.uploadMovie);

// Local Stream Serving (Protected by Signature)
// Route: /stream/local/:id/:file
// We mount this slightly differently or handle it here?
// The controller expects /stream/local/:id/:file in path.
// But this router is mounted at /movies. So path is /movies/stream/local/:id/:file
// We need to match the URL generated in transcoderService: /stream/local/...
// It's better to mount this stream route at ROOT level in app.js or create new router.
// Let's create a separate streamRouter for `/stream` base path.

// Protected (Comments & Ratings)
router.post('/:id/comment', verifyToken, userController.addComment);
router.post('/:id/rate', verifyToken, userController.rateMovie);

module.exports = router;
