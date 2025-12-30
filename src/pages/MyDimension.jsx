import { GlassCard } from '../components/GlassCard';
import { ParallaxPoster } from '../components/ParallaxPoster';
import { movies } from '../data/mockData';
import { Link } from 'react-router-dom';

export const MyDimension = () => {
    // Mock watchlist data (subset of movies)
    const watchlist = movies.slice(0, 3);

    return (
        <div className="min-h-screen pt-32 px-4 md:px-8 max-w-7xl mx-auto">
            <div className="mb-12">
                <h1 className="text-4xl font-bold mb-4">My Dimension</h1>
                <p className="text-white/60">Your personal collection of realities.</p>
            </div>

            {watchlist.length > 0 ? (
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
                    {watchlist.map((movie) => (
                        <Link to={`/portal/${movie.id}`} key={movie.id}>
                            <ParallaxPoster
                                title={movie.title}
                                image={movie.image}
                                year={movie.year}
                                rating={movie.rating}
                            />
                        </Link>
                    ))}

                    {/* Add New Placeholder */}
                    <GlassCard className="aspect-[2/3] flex flex-col items-center justify-center border-dashed border-white/20 hover:border-aurora-blue/50 cursor-pointer group">
                        <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform bg-white/5">
                            <span className="text-2xl font-light">+</span>
                        </div>
                        <span className="text-sm text-white/50">Details not found</span>
                    </GlassCard>
                </div>
            ) : (
                <div className="text-center py-20">
                    <p className="text-white/40">Your dimension is empty.</p>
                </div>
            )}
        </div>
    );
};
