import { useState } from 'react';
import { motion } from 'framer-motion';
import { Filter, Search } from 'lucide-react';
import { ParallaxPoster } from '../components/ParallaxPoster';
import { GlassCard } from '../components/GlassCard';
import { movies, genres } from '../data/mockData';
import { cn } from '../lib/utils';
import { Link } from 'react-router-dom';

export const TheVault = () => {
    const [selectedGenre, setSelectedGenre] = useState("All");
    const [searchQuery, setSearchQuery] = useState("");

    const filteredMovies = movies.filter(movie => {
        const matchesGenre = selectedGenre === "All" || movie.genre === selectedGenre;
        const matchesSearch = movie.title.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesGenre && matchesSearch;
    });

    return (
        <div className="min-h-screen pt-10">
            <div className="flex flex-col md:flex-row gap-8">
                {/* Sidebar Filters */}
                <aside className="w-full md:w-64 flex-shrink-0">
                    <GlassCard className="sticky top-24 p-6">
                        <div className="flex items-center gap-2 mb-6 text-aurora-blue">
                            <Filter size={20} />
                            <h2 className="font-bold text-lg">Filters</h2>
                        </div>

                        <div className="mb-6">
                            <div className="relative">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-white/50" size={16} />
                                <input
                                    type="text"
                                    placeholder="Search..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="w-full bg-white/5 border border-white/10 rounded-lg py-2 pl-10 pr-4 text-sm focus:outline-none focus:border-aurora-blue/50 transition-colors"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <h3 className="text-sm font-semibold text-white/70 mb-3 uppercase tracking-wider">Genres</h3>
                            {genres.map((genre) => (
                                <button
                                    key={genre}
                                    onClick={() => setSelectedGenre(genre)}
                                    className={cn(
                                        "w-full text-left px-4 py-2 rounded-lg text-sm transition-all",
                                        selectedGenre === genre
                                            ? "bg-aurora-blue/20 text-aurora-blue shadow-[0_0_10px_rgba(125,249,255,0.2)]"
                                            : "text-white/60 hover:bg-white/5 hover:text-white"
                                    )}
                                >
                                    {genre}
                                </button>
                            ))}
                        </div>
                    </GlassCard>
                </aside>

                {/* Movie Grid */}
                <main className="flex-1">
                    <div className="flex items-center justify-between mb-8">
                        <h1 className="text-3xl font-bold">
                            {selectedGenre === "All" ? "Full Catalog" : `${selectedGenre} Movies`}
                        </h1>
                        <span className="text-white/50 text-sm">
                            {filteredMovies.length} titles found
                        </span>
                    </div>

                    <motion.div
                        layout
                        className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
                    >
                        {filteredMovies.map((movie) => (
                            <motion.div
                                layout
                                key={movie.id}
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.3 }}
                            >
                                <Link to={`/portal/${movie.id}`}>
                                    <ParallaxPoster
                                        title={movie.title}
                                        image={movie.image}
                                        year={movie.year}
                                        rating={movie.rating}
                                    />
                                </Link>
                            </motion.div>
                        ))}
                    </motion.div>

                    {filteredMovies.length === 0 && (
                        <div className="text-center py-20 text-white/40">
                            <p className="text-xl">No signals found in this sector.</p>
                            <button
                                onClick={() => { setSelectedGenre("All"); setSearchQuery(""); }}
                                className="mt-4 text-aurora-blue hover:underline"
                            >
                                Reset Sensors
                            </button>
                        </div>
                    )}
                </main>
            </div>
        </div>
    );
};
