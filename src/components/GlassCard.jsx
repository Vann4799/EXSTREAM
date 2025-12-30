import { cn } from '../lib/utils';

export const GlassCard = ({ children, className, hoverEffect = true, ...props }) => {
    return (
        <div
            className={cn(
                "relative rounded-2xl border border-white/10 bg-glass-white/5 backdrop-blur-xl p-6",
                "shadow-[0_8px_32px_0_rgba(0,0,0,0.36)]",
                hoverEffect && "hover:bg-white/10 hover:border-white/20 hover:shadow-[0_8px_32px_0_rgba(125,249,255,0.1)] transition-all duration-500",
                className
            )}
            {...props}
        >
            {children}
        </div>
    );
};
