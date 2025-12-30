const { Movie, Comment, User, Rating } = require('../models');
const { Op } = require('sequelize');
const redisService = require('../services/redisService');
const securityService = require('../services/securityService');
const transcoderService = require('../services/transcoderService');
const path = require('path');
const fs = require('fs');

exports.getAllMovies = async (req, res) => {
    try {
        const movies = await Movie.findAll();
        res.json(movies);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getTrendingMovies = async (req, res) => {
    try {
        // Determine trending by views (REALTIME via Redis logic if implemented fully, distinct from DB)
        // For now, mixing DB sort
        const movies = await Movie.findAll({
            order: [['views', 'DESC']],
            limit: 10
        });
        res.json(movies);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getMovieBySlug = async (req, res) => {
    try {
        const movie = await Movie.findOne({
            where: {
                [Op.or]: [
                    { slug: req.params.slug },
                    { id: req.params.slug } // Allow ID lookup too roughly
                ]
            },
            include: [
                {
                    model: Comment,
                    include: [{ model: User, attributes: ['email'] }]
                },
                { model: Rating }
            ]
        });

        if (!movie) return res.status(404).json({ message: "Movie not found" });

        // Increment views (Redis + DB)
        redisService.incrementView(movie.id);
        // Sync Redis views to DB occasionally or just increment DB here as well for persistence
        movie.views += 1;
        await movie.save();

        res.json(movie);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Generates Signed URL for the client
exports.getStreamUrl = async (req, res) => {
    try {
        const movie = await Movie.findByPk(req.params.id);
        if (!movie) return res.status(404).json({ message: "Movie not found" });

        // Check if it's a local HLS stream
        if (movie.hls_master && movie.hls_master.startsWith('/stream/local/')) {
            // Generate signed URL for our local stream route
            const signedUrl = securityService.generateSignedUrl(movie.hls_master);
            return res.json({ streamUrl: signedUrl });
        }

        // If external URL, return as is (or handle external signing logic)
        res.json({ streamUrl: movie.hls_master });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Serve Local HLS Files (Protected)
exports.serveLocalStream = async (req, res) => {
    try {
        const { id, file } = req.params;
        const filePath = path.join(__dirname, '../../storage/hls', id, file);

        if (fs.existsSync(filePath)) {
            res.sendFile(filePath);
        } else {
            res.status(404).json({ message: "File not found" });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Upload & Transcode
exports.uploadMovie = async (req, res) => {
    try {
        if (!req.file) return res.status(400).json({ message: "No video uploaded" });

        const { title, year, genre } = req.body;

        // Create Movie Record (Pending)
        const movie = await Movie.create({
            title: title || "Untitled Upload",
            slug: (title || "untitled").toLowerCase().replace(/ /g, '-') + '-' + Date.now(),
            year: year || new Date().getFullYear(),
            genres: genre ? [genre] : ["Unknown"],
            hls_master: null // pending
        });

        // Trigger Transcoding (Async)
        transcoderService.transcodeToHLS(req.file.path, movie.id)
            .then(() => console.log(`Transcoding complete for movie ${movie.id}`))
            .catch(err => console.error(`Transcoding failed for movie ${movie.id}`, err));

        res.status(201).json({
            message: "Upload successful. Transcoding started in background.",
            movieId: movie.id
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
