const { createClient } = require('redis');

const client = createClient({
    url: process.env.REDIS_URL || 'redis://localhost:6379'
});

client.on('error', (err) => console.log('Redis Client Error', err));

// Try to connect, but don't crash if fails (soft dependency for now)
(async () => {
    try {
        await client.connect();
        console.log('Redis Connected!');
    } catch (e) {
        console.log('Redis Connection Failed - View counting will be in-memory or disabled');
    }
})();

exports.incrementView = async (movieId) => {
    try {
        if (!client.isOpen) return;
        const key = `movie:${movieId}:views`;
        await client.incr(key);
        // Add to trending set/zset if needed, simple increment for now
    } catch (error) {
        console.error('Redis Error:', error);
    }
};

exports.getViewCount = async (movieId) => {
    try {
        if (!client.isOpen) return 0;
        const key = `movie:${movieId}:views`;
        const views = await client.get(key);
        return parseInt(views) || 0;
    } catch (error) {
        return 0;
    }
};
