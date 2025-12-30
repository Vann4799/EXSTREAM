const { sequelize, Movie } = require('../models');

const movies = [
    {
        title: "Neon Genesis: Rebirth",
        slug: "neon-genesis-rebirth",
        description: "In a world where memories are currency, a hacker discovers a secret that could reset humanity.",
        year: 2045,
        genres: ["Sci-Fi", "Action"],
        country: "Japan",
        poster: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=1000&auto=format&fit=crop",
        backdrop: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=2000&auto=format&fit=crop",
        hls_master: "https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8", // Test HLS stream
        duration: 135,
        views: 12500
    },
    {
        title: "Cyber Void",
        slug: "cyber-void",
        description: "A detective hunts a rogue AI through the digital underworld of Neo-Tokyo.",
        year: 2077,
        genres: ["Thriller", "Cyberpunk"],
        country: "USA",
        poster: "https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?q=80&w=1000&auto=format&fit=crop",
        backdrop: "https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?q=80&w=2000&auto=format&fit=crop",
        hls_master: "https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8",
        duration: 110,
        views: 8900
    },
    {
        title: "Aurora",
        slug: "aurora",
        description: "The northern lights begin to speak, and one girl is listening.",
        year: 2029,
        genres: ["Drama", "Sci-Fi"],
        country: "Iceland",
        poster: "https://images.unsplash.com/photo-1480796927426-f609979314bd?q=80&w=1000&auto=format&fit=crop",
        backdrop: "https://images.unsplash.com/photo-1480796927426-f609979314bd?q=80&w=2000&auto=format&fit=crop",
        hls_master: "https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8",
        duration: 98,
        views: 3400
    },
    {
        title: "The Glass City",
        slug: "the-glass-city",
        description: "Everything is transparent, yet everyone has secrets to hide.",
        year: 2050,
        genres: ["Mystery", "Sci-Fi"],
        country: "France",
        poster: "https://images.unsplash.com/photo-1478760329108-5c3ed9d495a0?q=80&w=1000&auto=format&fit=crop",
        backdrop: "https://images.unsplash.com/photo-1478760329108-5c3ed9d495a0?q=80&w=2000&auto=format&fit=crop",
        hls_master: "https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8",
        duration: 115,
        views: 5600
    },
    {
        title: "Quantum Echo",
        slug: "quantum-echo",
        description: "A physics experiment gone wrong creates echoes of the past that must be silenced.",
        year: 2035,
        genres: ["Action", "Thriller"],
        country: "UK",
        poster: "https://images.unsplash.com/photo-1614728853913-1e22216d2994?q=80&w=1000&auto=format&fit=crop",
        backdrop: "https://images.unsplash.com/photo-1614728853913-1e22216d2994?q=80&w=2000&auto=format&fit=crop",
        hls_master: "https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8",
        duration: 140,
        views: 15600
    },
    {
        title: "Midnight Drive",
        slug: "midnight-drive",
        description: "Two racers find love on the neon-lit highways of the future.",
        year: 2088,
        genres: ["Romance", "Action"],
        country: "South Korea",
        poster: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=1000&auto=format&fit=crop",
        backdrop: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=2000&auto=format&fit=crop",
        hls_master: "https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8",
        duration: 105,
        views: 1200
    }
];

async function seed() {
    try {
        await sequelize.sync({ force: true }); // Reset DB
        console.log('Database synced!');

        await Movie.bulkCreate(movies);
        console.log('Movies seeded!');

        process.exit(0);
    } catch (err) {
        console.error('Seeding failed:', err);
        process.exit(1);
    }
}

seed();
