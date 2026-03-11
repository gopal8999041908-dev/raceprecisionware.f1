import { useState, useEffect } from 'react';
import { useShop } from '../context/ShopContext';
import { ShoppingCart, Search, User, Menu, X, Zap } from 'lucide-react';

const Navbar = ({ currentView, setCurrentView }) => {
    const { cart, toggleCart, isCartOpen } = useShop();
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);

    const navLinks = [
        { label: 'ALL TEAMS', view: 'home' },
        { label: 'APPAREL', view: 'apparel' }, // For now mapping to views, later maybe filter
        { label: 'MODELS', view: 'models' },
        { label: 'COLLECTIBLES', view: 'collectibles' },
    ];

    return (
        <nav
            className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'glass-nav py-3' : 'bg-transparent py-5'
                }`}
        >
            <div className="container mx-auto px-4 md:px-8 flex items-center justify-between">
                {/* Branding */}
                <div
                    className="flex items-center gap-2 cursor-pointer group"
                    onClick={() => setCurrentView('home')}
                >
                    <Zap className="w-8 h-8 text-neon-aqua group-hover:text-white transition-colors" />
                    <span className="text-xl md:text-2xl font-bold tracking-wider italic">
                        VELOCITY <span className="text-neon-aqua">F1</span>
                    </span>
                </div>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <button
                            key={link.label}
                            onClick={() => setCurrentView(link.view)}
                            className={`text-sm font-bold tracking-widest transition-colors relative group ${currentView === link.view ? 'text-neon-aqua' : 'text-gray-300 hover:text-neon-aqua'
                                }`}
                        >
                            {link.label}
                            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-neon-aqua transition-all group-hover:w-full"></span>
                        </button>
                    ))}
                </div>

                {/* Icons */}
                <div className="flex items-center gap-4 md:gap-6">
                    <button className="text-gray-300 hover:text-neon-aqua transition-colors">
                        <Search className="w-5 h-5" />
                    </button>
                    <button className="hidden md:block text-gray-300 hover:text-neon-aqua transition-colors">
                        <User className="w-5 h-5" />
                    </button>

                    <button
                        className="relative text-gray-300 hover:text-neon-aqua transition-transform active:scale-95"
                        onClick={toggleCart}
                    >
                        <ShoppingCart className="w-6 h-6" />
                        {totalItems > 0 && (
                            <span className="absolute -top-2 -right-2 bg-alert-coral text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full animate-pulse-glow">
                                {totalItems}
                            </span>
                        )}
                    </button>

                    {/* Mobile Menu Toggle */}
                    <button
                        className="md:hidden text-gray-300 hover:text-white"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    >
                        {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu Dropdown */}
            {isMobileMenuOpen && (
                <div className="md:hidden absolute top-full left-0 w-full glass-nav border-t border-gray-800 animate-slide-up">
                    <div className="flex flex-col p-4 gap-4">
                        {navLinks.map((link) => (
                            <button
                                key={link.label}
                                className="text-left font-bold tracking-widest text-gray-300 hover:text-neon-aqua py-2 border-b border-gray-800"
                                onClick={() => {
                                    setCurrentView(link.view);
                                    setIsMobileMenuOpen(false);
                                }}
                            >
                                {link.label}
                            </button>
                        ))}
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
