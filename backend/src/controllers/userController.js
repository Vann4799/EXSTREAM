const { Comment, Rating, Watchlist, Movie, User } = require('../models');

exports.addComment = async (req, res) => {
    try {
        const { text } = req.body;
        const { id } = req.params; // Movie ID

        const comment = await Comment.create({
            text,
            UserId: req.userId,
            MovieId: id
        });

        const commentWithUser = await Comment.findByPk(comment.id, {
            include: [{ model: User, attributes: ['email'] }]
        });

        res.status(201).json(commentWithUser);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.rateMovie = async (req, res) => {
    try {
        const { stars } = req.body;
        const { id } = req.params; // Movie ID

        // Check if rating exists
        let rating = await Rating.findOne({
            where: { UserId: req.userId, MovieId: id }
        });

        if (rating) {
            rating.stars = stars;
            await rating.save();
        } else {
            rating = await Rating.create({
                stars,
                UserId: req.userId,
                MovieId: id
            });
        }

        res.json({ message: "Rating saved", rating });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.addToWatchlist = async (req, res) => {
    try {
        const { movieId } = req.body;

        // Check if already in watchlist
        const existing = await Watchlist.findOne({
            where: { UserId: req.userId, MovieId: movieId }
        });

        if (existing) {
            return res.status(400).json({ message: "Already in watchlist" });
        }

        await Watchlist.create({
            UserId: req.userId,
            MovieId: movieId
        });

        res.status(201).json({ message: "Added to watchlist" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getWatchlist = async (req, res) => {
    try {
        const user = await User.findByPk(req.userId, {
            include: [{ model: Movie, as: 'WatchlistMovies' }]
        });

        res.json(user.WatchlistMovies);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
