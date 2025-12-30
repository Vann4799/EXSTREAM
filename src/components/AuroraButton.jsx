import { motion } from 'framer-motion';
import { cn } from '../lib/utils';

export const AuroraButton = ({ children, className, glow = "blue", ...props }) => {
    const glowColors = {
        blue: "shadow-[0_0_20px_rgba(125,249,255,0.4)] hover:shadow-[0_0_30px_rgba(125,249,255,0.6)]",
        violet: "shadow-[0_0_20px_rgba(155,92,255,0.4)] hover:shadow-[0_0_30px_rgba(155,92,255,0.6)]",
        pink: "shadow-[0_0_20px_rgba(255,79,216,0.4)] hover:shadow-[0_0_30px_rgba(255,79,216,0.6)]",
    };

    const borderColors = {
        blue: "border-aurora-blue/50",
        violet: "border-cyber-violet/50",
        pink: "border-neon-pink/50",
    };

    return (
        <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={cn(
                "relative overflow-hidden px-6 py-3 rounded-xl font-bold tracking-wide uppercase text-sm backdrop-blur-md bg-white/5 border transition-all duration-300",
                borderColors[glow],
                glowColors[glow],
                className
            )}
            {...props}
        >
            <span className="relative z-10">{children}</span>
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full hover:animate-[shimmer_1s_infinite]" />
        </motion.button>
    );
};
