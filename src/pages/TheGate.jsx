import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Play } from 'lucide-react';
import { AuroraButton } from '../components/AuroraButton';
import { ParallaxPoster } from '../components/ParallaxPoster';
import { movies } from '../data/mockData';

export const TheGate = () => {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start start", "end start"]
    });

    const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
    const heroOpacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

    return (
        <div ref={ref} className="min-h-screen">
            {/* Hero Section */}
            <section className="relative h-[85vh] flex items-center justify-center overflow-hidden">
                <motion.div
                    style={{ y: heroY, opacity: heroOpacity }}
                    className="relative z-10 text-center px-4 max-w-5xl mx-auto"
                >
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        className="mb-6"
                    >
                        <span className="inline-block py-1 px-3 rounded-full bg-white/10 border border-white/20 text-aurora-blue text-sm uppercase tracking-widest mb-4">
                            Now Streaming
                        </span>
                        <h1 className="text-6xl md:text-8xl font-black tracking-tighter mb-6 bg-clip-text text-transparent bg-gradient-to-b from-white via-white to-white/50 drop-shadow-[0_0_30px_rgba(255,255,255,0.3)]">
                            NEON GENESIS
                        </h1>
                        <p className="text-lg md:text-2xl text-white/70 max-w-2xl mx-auto mb-10 leading-relaxed font-light">
                            Experience the next evolution of cinema.
                            Immerse yourself in a world where dreams and reality converge.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5, duration: 0.8 }}
                        className="flex flex-col sm:flex-row items-center justify-center gap-6"
                    >
                        <Link to="/theater">
                            <AuroraButton glow="blue" className="w-full sm:w-auto min-w-[180px] text-lg">
                                <span className="flex items-center justify-center gap-2">
                                    <Play fill="currentColor" size={20} /> Watch Now
                                </span>
                            </AuroraButton>
                        </Link>
                        <Link to="/portal/1">
                            <AuroraButton glow="violet" className="w-full sm:w-auto min-w-[180px] text-lg bg-transparent border-white/20 hover:bg-white/5">
                                More Info
                            </AuroraButton>
                        </Link>
                    </motion.div>
                </motion.div>
            </section>

            {/* Trending Section */}
            <section className="relative z-20 pb-20">
                <div className="flex items-end justify-between mb-10 px-4">
                    <div>
                        <h2 className="text-3xl font-bold mb-2">Trending Now</h2>
                        <div className="h-1 w-20 bg-gradient-to-r from-aurora-blue to-transparent rounded-full" />
                    </div>
                    <Link to="/vault" className="text-sm text-aurora-blue hover:text-white transition-colors">
                        View All &to;
                    </Link>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6 px-4">
                    {movies.map((movie) => (
                        <Link to={`/portal/${movie.id}`} key={movie.id}>
                            <ParallaxPoster
                                title={movie.title}
                                image={movie.image}
                                year={movie.year}
                                rating={movie.rating}
                            />
                        </Link>
                    ))}
                </div>
            </section>

            {/* Secret Catalog Teaser */}
            <section className="relative py-20 px-4">
                <div className="absolute inset-0 bg-gradient-to-t from-midnight-void via-midnight-void/80 to-transparent" />
                <div className="relative z-10 glass-card max-w-4xl mx-auto p-12 text-center rounded-[3rem] border border-white/5">
                    <h2 className="text-4xl md:text-5xl font-bold mb-6 text-glow">Unlock The Vault</h2>
                    <p className="text-xl text-white/60 mb-8 max-w-xl mx-auto">
                        Access thousands of premium titles from across the multiverse.
                        Curated daily for the discerning viewer.
                    </p>
                    <Link to="/vault">
                        <AuroraButton glow="pink" className="text-xl px-10 py-4">
                            Enter The Vault
                        </AuroraButton>
                    </Link>
                </div>
            </section>
        </div>
    );
};
