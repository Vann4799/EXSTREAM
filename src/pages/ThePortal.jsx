import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Play, Star, Clock, Calendar, Share2, Plus } from 'lucide-react';
import { AuroraButton } from '../components/AuroraButton';
import { GlassCard } from '../components/GlassCard';
import { movies } from '../data/mockData';

export const ThePortal = () => {
    const { id } = useParams();
    const movie = movies.find(m => m.id === parseInt(id));

    if (!movie) return <div className="text-center py-20">Signal lost...</div>;

    return (
        <div className="min-h-screen relative -mt-24">
            {/* Background Hero */}
            <div className="absolute inset-0 h-[70vh] z-0 overflow-hidden">
                <div
                    className="w-full h-full bg-cover bg-center opacity-40 blur-sm scale-110"
                    style={{ backgroundImage: `url(${movie.image})` }}
                />
                <div className="absolute inset-0 bg-gradient-to-b from-midnight-void/30 via-midnight-void/80 to-midnight-void" />
            </div>

            <div className="relative z-10 container mx-auto px-4 pt-40">
                <div className="flex flex-col md:flex-row gap-12 items-start">
                    {/* Poster */}
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="w-full md:w-1/3 max-w-[350px] mx-auto md:mx-0 flex-shrink-0"
                    >
                        <div className="aspect-[2/3] rounded-2xl overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.5)] border border-white/10 relative group">
                            <img src={movie.image} alt={movie.title} className="w-full h-full object-cover" />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center pb-8">
                                {/* Optional overlay content */}
                            </div>
                        </div>
                    </motion.div>

                    {/* Details */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                        className="flex-1"
                    >
                        <div className="flex flex-wrap items-center gap-4 mb-4 text-sm font-medium">
                            <span className="px-3 py-1 bg-white/10 rounded-full border border-white/10 backdrop-blur-md">
                                {movie.genre}
                            </span>
                            <span className="flex items-center gap-1 text-aurora-blue">
                                <Star size={16} fill="currentColor" /> {movie.rating}
                            </span>
                            <span className="flex items-center gap-1 text-white/60">
                                <Calendar size={16} /> {movie.year}
                            </span>
                            <span className="flex items-center gap-1 text-white/60">
                                <Clock size={16} /> 2h 15m
                            </span>
                        </div>

                        <h1 className="text-5xl md:text-7xl font-black mb-6 text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-white/50 leading-tight">
                            {movie.title}
                        </h1>

                        <GlassCard className="mb-8 p-8 border-l-4 border-l-aurora-blue rounded-r-2xl rounded-l-none">
                            <p className="text-lg md:text-xl text-white/80 leading-relaxed font-light">
                                {movie.synopsis}
                            </p>
                        </GlassCard>

                        <div className="flex flex-wrap gap-4 mb-10">
                            <Link to="/theater">
                                <AuroraButton glow="blue" className="px-8 py-4 text-lg">
                                    <span className="flex items-center gap-3">
                                        <Play fill="currentColor" /> Play Movie
                                    </span>
                                </AuroraButton>
                            </Link>
                            <AuroraButton glow="pink" className="bg-transparent border-white/20 hover:bg-white/10">
                                <span className="flex items-center gap-2">
                                    <Plus size={20} /> Add to List
                                </span>
                            </AuroraButton>
                            <button className="p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
                                <Share2 size={24} />
                            </button>
                        </div>

                        <div className="space-y-4">
                            <h3 className="text-xl font-bold">Cast & Crew</h3>
                            <div className="flex flex-wrap gap-4">
                                {movie.cast.map((actor, i) => (
                                    <div key={i} className="flex items-center gap-3 bg-white/5 pr-4 rounded-full border border-white/5">
                                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gray-700 to-gray-900 flex items-center justify-center text-xs">
                                            {actor.split(" ").map(n => n[0]).join("")}
                                        </div>
                                        <span className="text-sm font-medium">{actor}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};
