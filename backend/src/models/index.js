const sequelize = require('../config/database');
const { DataTypes } = require('sequelize');

const User = sequelize.define('User', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    email: { type: DataTypes.STRING, unique: true, allowNull: false },
    password_hash: { type: DataTypes.STRING, allowNull: false },
});

const Movie = sequelize.define('Movie', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    slug: { type: DataTypes.STRING, unique: true, allowNull: false },
    title: { type: DataTypes.STRING, allowNull: false },
    description: { type: DataTypes.TEXT },
    year: { type: DataTypes.INTEGER },
    genres: { type: DataTypes.JSON }, // stored as ["Sci-Fi", "Action"]
    country: { type: DataTypes.STRING },
    poster: { type: DataTypes.STRING },
    backdrop: { type: DataTypes.STRING },
    hls_master: { type: DataTypes.STRING }, // URL to m3u8
    duration: { type: DataTypes.INTEGER }, // in minutes
    views: { type: DataTypes.INTEGER, defaultValue: 0 },
});

const Comment = sequelize.define('Comment', {
    text: { type: DataTypes.TEXT, allowNull: false },
});

const Rating = sequelize.define('Rating', {
    stars: { type: DataTypes.INTEGER, allowNull: false, validate: { min: 1, max: 5 } },
});

const Watchlist = sequelize.define('Watchlist', {});

// Relationships
User.hasMany(Comment);
Comment.belongsTo(User);

Movie.hasMany(Comment);
Comment.belongsTo(Movie);

User.hasMany(Rating);
Rating.belongsTo(User);
Rating.belongsTo(Movie);

User.belongsToMany(Movie, { through: Watchlist, as: 'WatchlistMovies' });
Movie.belongsToMany(User, { through: Watchlist });

module.exports = {
    sequelize,
    User,
    Movie,
    Comment,
    Rating,
    Watchlist
};
