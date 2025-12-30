import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, Volume2, VolumeX, Maximize, Settings, ArrowLeft } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { AuroraButton } from '../components/AuroraButton';

export const TheTheater = () => {
    const [playing, setPlaying] = useState(false);
    const [muted, setMuted] = useState(false);
    const [showUI, setShowUI] = useState(true);
    const [progress, setProgress] = useState(30);
    const timeoutRef = useRef(null);
    const navigate = useNavigate();

    const handleMouseMove = () => {
        setShowUI(true);
        if (timeoutRef.current) clearTimeout(timeoutRef.current);
        timeoutRef.current = setTimeout(() => {
            if (playing) setShowUI(false);
        }, 3000);
    };

    useEffect(() => {
        return () => {
            if (timeoutRef.current) clearTimeout(timeoutRef.current);
        };
    }, []);

    return (
        <div
            className="fixed inset-0 z-50 bg-black flex items-center justify-center overflow-hidden"
            onMouseMove={handleMouseMove}
            onClick={() => setPlaying(!playing)}
        >
            {/* Background Ambience */}
            <div className="absolute inset-0 bg-aurora-blue/5 animate-pulse pointer-events-none" />

            {/* Mock Video Content */}
            <div className="w-full h-full relative">
                <img
                    src="https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=2000&auto=format&fit=crop"
                    alt="Movie Content"
                    className="w-full h-full object-cover opacity-60"
                />
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    {!playing && (
                        <motion.div
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            className="w-20 h-20 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20 shadow-[0_0_50px_rgba(125,249,255,0.3)]"
                        >
                            <Play fill="white" size={32} className="ml-1" />
                        </motion.div>
                    )}
                </div>
            </div>

            {/* UI Overlay */}
            <AnimatePresence>
                {showUI && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 flex flex-col justify-between p-8 bg-gradient-to-b from-black/60 via-transparent to-black/80 pointer-events-none"
                    >
                        {/* Top Bar */}
                        <div className="flex items-center justify-between pointer-events-auto">
                            <button onClick={(e) => { e.stopPropagation(); navigate(-1); }} className="p-3 rounded-full hover:bg-white/10 transition-colors">
                                <ArrowLeft />
                            </button>
                            <h3 className="font-bold tracking-widest text-shadow-glow">NEON GENESIS: REBIRTH</h3>
                            <div className="w-10" />
                        </div>

                        {/* Bottom Controls */}
                        <div className="space-y-4 pointer-events-auto w-full max-w-5xl mx-auto">
                            {/* Progress Bar */}
                            <div className="relative group cursor-pointer h-1 hover:h-2 transition-all bg-white/20 rounded-full" onClick={(e) => e.stopPropagation()}>
                                <div
                                    className="absolute top-0 left-0 h-full bg-aurora-blue rounded-full shadow-[0_0_15px_#7DF9FF]"
                                    style={{ width: `${progress}%` }}
                                />
                                <div
                                    className="absolute top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity"
                                    style={{ left: `${progress}%` }}
                                />
                            </div>

                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-6">
                                    <button onClick={(e) => { e.stopPropagation(); setPlaying(!playing); }} className="hover:text-aurora-blue transition-colors">
                                        {playing ? <Pause fill="currentColor" /> : <Play fill="currentColor" />}
                                    </button>
                                    <button onClick={(e) => { e.stopPropagation(); setMuted(!muted); }} className="hover:text-aurora-blue transition-colors">
                                        {muted ? <VolumeX /> : <Volume2 />}
                                    </button>
                                    <span className="text-sm font-mono text-white/70">00:34:12 / 02:15:00</span>
                                </div>

                                <div className="flex items-center gap-6">
                                    <button className="text-sm font-bold border border-white/20 px-2 py-0.5 rounded hover:bg-white/10">4K</button>
                                    <button onClick={(e) => e.stopPropagation()} className="hover:text-aurora-blue transition-colors"><Settings size={20} /></button>
                                    <button onClick={(e) => e.stopPropagation()} className="hover:text-aurora-blue transition-colors"><Maximize size={20} /></button>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};
