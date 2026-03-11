import { ArrowRight, TrendingUp, Package, Zap, Award } from 'lucide-react';
import { TEAMS } from '../data/teams';
import { PRODUCTS } from '../data/products';

const Hero = ({ setCurrentView }) => {
    return (
        <div className="relative min-h-screen flex flex-col justify-center overflow-hidden pt-20">
            {/* Background Gradient Mesh */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-[-20%] left-[-10%] w-[50vw] h-[50vw] bg-neon-aqua/5 rounded-full blur-[100px] animate-pulse"></div>
                <div className="absolute bottom-[-10%] right-[-10%] w-[40vw] h-[40vw] bg-alert-coral/5 rounded-full blur-[100px] animate-pulse delay-1000"></div>
                <div className="absolute top-[30%] left-[30%] w-[20vw] h-[20vw] bg-white/5 rounded-full blur-[80px]"></div>
            </div>

            <div className="container mx-auto px-4 md:px-8 relative z-10 flex flex-col items-center text-center">
                {/* Main Headline */}
                <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold tracking-tighter leading-none mb-6 animate-slide-up">
                    RACE <span className="text-neon-aqua text-glow">PRECISION</span>
                    <br />
                    WEAR <span className="text-alert-coral text-glow">PERFORMANCE</span>
                </h1>

                {/* Subheading */}
                <p className="text-xl md:text-2xl text-gray-400 max-w-2xl mb-10 tracking-wide font-light animate-fade-in" style={{ animationDelay: '0.3s' }}>
                    The official premium merchandise partner for Formula 1™ enthusiasts.
                    Engineered for speed, designed for style.
                </p>

                {/* CTAs */}
                <div className="flex flex-col md:flex-row gap-6 mb-20 animate-fade-in" style={{ animationDelay: '0.6s' }}>
                    <button
                        className="px-10 py-4 bg-neon-aqua text-racing-black font-bold text-lg tracking-widest hover:bg-white transition-colors flex items-center gap-2 group"
                    >
                        EXPLORE COLLECTION
                        <ArrowRight className="group-hover:translate-x-1 transition-transform" />
                    </button>
                    <button
                        className="px-10 py-4 border border-neon-aqua text-neon-aqua font-bold text-lg tracking-widest hover:bg-neon-aqua/10 transition-colors"
                    >
                        VIEW FEATURED
                    </button>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 w-full max-w-5xl animate-fade-in" style={{ animationDelay: '0.9s' }}>
                    <StatCard icon={<TrendingUp />} label="10+ TEAMS" value={TEAMS.length} />
                    <StatCard icon={<Package />} label="500+ PRODUCTS" value={PRODUCTS.length + "+"} />
                    <StatCard icon={<Zap />} label="48H SHIPPING" value="GLOBAL" />
                    <StatCard icon={<Award />} label="100% AUTHENTIC" value="OFFICIAL" />
                </div>
            </div>
        </div>
    );
};

const StatCard = ({ icon, label, value }) => (
    <div className="bg-surface/50 backdrop-blur-sm border border-neon-aqua/20 p-6 flex flex-col items-center justify-center hover:border-neon-aqua transition-colors group hover:-translate-y-1 duration-300">
        <div className="text-neon-aqua mb-2 group-hover:scale-110 transition-transform">{icon}</div>
        <div className="text-2xl md:text-3xl font-bold text-white mb-1">{value}</div>
        <div className="text-xs md:text-sm text-gray-400 tracking-widest">{label}</div>
    </div>
);

export default Hero;
