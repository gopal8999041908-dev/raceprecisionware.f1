import { TEAMS } from '../data/teams';
import { PRODUCTS } from '../data/products';
import { ArrowRight } from 'lucide-react';

const TeamGrid = ({ onTeamSelect }) => {
    return (
        <section className="py-20 bg-racing-black relative overflow-hidden">
            <div className="container mx-auto px-4 md:px-8">
                <h2 className="text-4xl md:text-5xl font-bold mb-12 tracking-tighter flex items-center gap-4">
                    SHOP BY <span className="text-neon-aqua">TEAM</span>
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {TEAMS.map((team) => {
                        const productCount = PRODUCTS.filter(p => p.teamId === team.id).length;

                        return (
                            <div
                                key={team.id}
                                onClick={() => onTeamSelect(team.id)}
                                className="group relative h-64 bg-surface rounded-xl overflow-hidden cursor-pointer border border-white/5 hover:border-neon-aqua transition-all duration-300 transform hover:-translate-y-2 hover:shadow-[0_0_30px_rgba(95,225,198,0.1)]"
                            >
                                {/* Background Color/Gradient with opacity */}
                                <div
                                    className="absolute inset-0 opacity-10 group-hover:opacity-20 transition-opacity duration-500"
                                    style={{ background: `linear-gradient(135deg, ${team.color}, ${team.accent})` }}
                                />

                                <div className="absolute inset-0 p-8 flex flex-col justify-between z-10">
                                    <div className="flex justify-between items-start">
                                        <div
                                            className="w-16 h-16 rounded-full flex items-center justify-center bg-white shadow-lg group-hover:scale-110 transition-transform duration-300 overflow-hidden p-2"
                                        >
                                            <img src={team.logo} alt={team.name} className="w-full h-full object-contain" />
                                        </div>
                                        <span className="bg-white/10 backdrop-blur-md text-xs font-bold py-1 px-3 rounded-full text-white border border-white/10">
                                            {productCount} PRODUCTS
                                        </span>
                                    </div>

                                    <div>
                                        <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-neon-aqua transition-colors">
                                            {team.name}
                                        </h3>
                                        <div className="flex items-center gap-2 text-sm text-gray-400 font-bold tracking-widest group-hover:text-white transition-colors">
                                            EXPLORE COLLECTION <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default TeamGrid;
