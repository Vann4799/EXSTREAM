const express = require('express');
const router = express.Router();
const movieController = require('../controllers/movieController');
const securityService = require('../services/securityService');

// This router will be mounted at /stream/local
// Incoming URL: /stream/local/:id/:file?exp=...&sig=...

router.get('/:id/:file', securityService.verifySignature, movieController.serveLocalStream);

module.exports = router;
