import { User, CreditCard, Settings, Bell, Shield, LogOut } from 'lucide-react';
import { GlassCard } from '../components/GlassCard';
import { AuroraButton } from '../components/AuroraButton';

export const MyAura = () => {
    const menuItems = [
        { icon: User, label: "Identity", desc: "Manage your digital avatar" },
        { icon: CreditCard, label: "Subscription", desc: "Premium Access: Active" },
        { icon: Bell, label: "Notifications", desc: "Signal Preferences" },
        { icon: Shield, label: "Privacy", desc: "Encryption Level: Max" },
        { icon: Settings, label: "System", desc: "Interface Settings" },
    ];

    return (
        <div className="min-h-screen pt-32 px-4 md:px-8 max-w-4xl mx-auto">
            <div className="flex items-center gap-6 mb-12">
                <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-aurora-blue to-neon-pink p-1 shadow-[0_0_30px_rgba(255,79,216,0.3)]">
                    <img
                        src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200&auto=format&fit=crop"
                        alt="Profile"
                        className="w-full h-full rounded-full object-cover border-4 border-midnight-void"
                    />
                </div>
                <div>
                    <h1 className="text-3xl font-bold mb-1">Traveler #734</h1>
                    <p className="text-aurora-blue text-sm">Level 4: Void Walker</p>
                </div>
            </div>

            <div className="grid gap-4">
                {menuItems.map((item, i) => (
                    <GlassCard key={i} className="flex items-center gap-6 p-6 hover:bg-white/10 cursor-pointer transition-colors group">
                        <div className="p-3 rounded-xl bg-white/5 group-hover:bg-aurora-blue/20 group-hover:text-aurora-blue transition-colors">
                            <item.icon size={24} />
                        </div>
                        <div className="flex-1">
                            <h3 className="font-bold text-lg">{item.label}</h3>
                            <p className="text-sm text-white/50">{item.desc}</p>
                        </div>
                        <div className="w-2 h-2 rounded-full bg-white/20 group-hover:bg-aurora-blue transition-colors" />
                    </GlassCard>
                ))}
            </div>

            <div className="mt-12 text-center">
                <button className="text-red-500 hover:text-red-400 flex items-center gap-2 mx-auto font-medium transition-colors">
                    <LogOut size={20} /> Disconnect
                </button>
            </div>
        </div>
    );
};
