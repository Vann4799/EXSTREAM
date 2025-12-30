const express = require('express');
const cors = require('cors');
const { sequelize } = require('./models');

const authRoutes = require('./routes/authRoutes');
const movieRoutes = require('./routes/movieRoutes');
const userRoutes = require('./routes/userRoutes');
const streamRoutes = require('./routes/streamRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/auth', authRoutes);
app.use('/movies', movieRoutes);
app.use('/stream/local', streamRoutes); // Mount stream router
app.use('/', userRoutes); // For /watchlist

// Health Check
app.get('/', (req, res) => {
    res.json({ message: "EXATREAM API is running. Welcome to the Void." });
});

// Start Server
app.listen(PORT, async () => {
    console.log(`Server running on port ${PORT}`);
    try {
        // We already synced via seed.js, but this ensures connection
        await sequelize.authenticate();
        console.log('Database connected.');
    } catch (err) {
        console.error('Unable to connect to the database:', err);
    }
});
