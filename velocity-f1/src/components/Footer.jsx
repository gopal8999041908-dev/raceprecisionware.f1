import { Zap, Instagram, Twitter, Facebook, Youtube } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-racing-black border-t border-white/10 pt-16 pb-8">
            <div className="container mx-auto px-4 md:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                    {/* Brand */}
                    <div className="flex flex-col gap-4">
                        <div className="flex items-center gap-2">
                            <Zap className="w-6 h-6 text-neon-aqua" />
                            <span className="text-xl font-bold tracking-wider italic">
                                VELOCITY <span className="text-neon-aqua">F1</span>
                            </span>
                        </div>
                        <p className="text-gray-400 text-sm leading-relaxed">
                            Premium Formula 1 merchandise for the ultimate racing enthusiast.
                            Official partner of speed.
                        </p>
                    </div>

                    {/* Shop */}
                    <div>
                        <h3 className="font-bold tracking-widest text-white mb-6">SHOP</h3>
                        <ul className="space-y-4 text-gray-400 text-sm">
                            <li className="hover:text-neon-aqua cursor-pointer transition-colors">All Products</li>
                            <li className="hover:text-neon-aqua cursor-pointer transition-colors">New Arrivals</li>
                            <li className="hover:text-neon-aqua cursor-pointer transition-colors">Best Sellers</li>
                            <li className="hover:text-neon-aqua cursor-pointer transition-colors">Sale</li>
                        </ul>
                    </div>

                    {/* Support */}
                    <div>
                        <h3 className="font-bold tracking-widest text-white mb-6">SUPPORT</h3>
                        <ul className="space-y-4 text-gray-400 text-sm">
                            <li className="hover:text-neon-aqua cursor-pointer transition-colors">Contact Us</li>
                            <li className="hover:text-neon-aqua cursor-pointer transition-colors">Shipping Information</li>
                            <li className="hover:text-neon-aqua cursor-pointer transition-colors">Returns & Exchanges</li>
                            <li className="hover:text-neon-aqua cursor-pointer transition-colors">FAQ</li>
                        </ul>
                    </div>

                    {/* Connect */}
                    <div>
                        <h3 className="font-bold tracking-widest text-white mb-6">CONNECT</h3>
                        <div className="flex gap-4">
                            <a href="#" className="w-10 h-10 rounded-full bg-surface flex items-center justify-center hover:bg-neon-aqua hover:text-racing-black transition-all">
                                <Instagram className="w-5 h-5" />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-surface flex items-center justify-center hover:bg-neon-aqua hover:text-racing-black transition-all">
                                <Twitter className="w-5 h-5" />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-surface flex items-center justify-center hover:bg-neon-aqua hover:text-racing-black transition-all">
                                <Facebook className="w-5 h-5" />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-surface flex items-center justify-center hover:bg-neon-aqua hover:text-racing-black transition-all">
                                <Youtube className="w-5 h-5" />
                            </a>
                        </div>
                    </div>
                </div>

                <div className="border-t border-white/5 pt-8 text-center text-gray-600 text-sm">
                    <p>&copy; 2026 VELOCITY F1 MOTORSPORT. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
