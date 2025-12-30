import { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Film, Tv, PlayCircle, User, Search, Layers } from 'lucide-react';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

export const FloatingNavbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navItems = [
        { name: 'The Gate', icon: Home, path: '/' },
        { name: 'The Vault', icon: Film, path: '/vault' },
        { name: 'The Theater', icon: PlayCircle, path: '/theater' },
        { name: 'My Dimension', icon: Layers, path: '/dimension' },
        { name: 'My Aura', icon: User, path: '/aura' },
    ];

    return (
        <>
            <motion.nav
                initial={{ y: -100 }}
                animate={{ y: 0 }}
                className={cn(
                    "fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 transition-all duration-300",
                    scrolled ? "bg-midnight-void/80 backdrop-blur-xl border-b border-white/5" : "bg-transparent"
                )}
            >
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-aurora-blue to-neon-pink animate-pulse" />
                    <span className="text-xl font-bold tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-white to-aurora-blue">
                        EXATREAM
                    </span>
                </div>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center gap-2 bg-white/5 backdrop-blur-lg border border-white/10 rounded-full px-2 py-1">
                    {navItems.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            className={({ isActive }) => cn(
                                "relative px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 flex items-center gap-2",
                                isActive
                                    ? "text-midnight-void bg-aurora-blue shadow-[0_0_15px_rgba(125,249,255,0.5)]"
                                    : "text-white/70 hover:text-white hover:bg-white/10"
                            )}
                        >
                            <item.icon size={16} />
                            {item.name}
                        </NavLink>
                    ))}
                </div>

                <div className="flex items-center gap-4">
                    <button className="p-2 rounded-full hover:bg-white/10 transition-colors">
                        <Search size={20} className="text-aurora-blue" />
                    </button>

                    {/* Mobile Menu Toggle */}
                    <button
                        className="md:hidden p-2"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    >
                        <div className="w-6 h-0.5 bg-white mb-1.5" />
                        <div className="w-6 h-0.5 bg-white mb-1.5" />
                        <div className="w-6 h-0.5 bg-white" />
                    </button>
                </div>
            </motion.nav>

            {/* Mobile Nav */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="fixed inset-0 z-40 bg-midnight-void/95 backdrop-blur-3xl pt-24 px-6 md:hidden"
                    >
                        <div className="flex flex-col gap-4">
                            {navItems.map((item) => (
                                <NavLink
                                    key={item.path}
                                    to={item.path}
                                    onClick={() => setMobileMenuOpen(false)}
                                    className={({ isActive }) => cn(
                                        "flex items-center gap-4 p-4 rounded-xl text-lg font-medium border border-white/5",
                                        isActive ? "bg-aurora-blue/20 text-aurora-blue border-aurora-blue/30" : "text-white/80"
                                    )}
                                >
                                    <item.icon size={24} />
                                    {item.name}
                                </NavLink>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};
