import { X, Award, Zap, Package, Shield, Star, ShoppingCart } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { TEAMS } from '../data/teams';
import { useState } from 'react';

const ProductModal = ({ product, onClose }) => {
    const { addToCart } = useShop();
    const [quantity, setQuantity] = useState(1);
    const [selectedSize, setSelectedSize] = useState('M');
    const [activeTab, setActiveTab] = useState('details');

    if (!product) return null;

    const team = TEAMS.find(t => t.id === product.teamId);

    return (
        <div className="fixed inset-0 z-[80] flex items-center justify-center p-4">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-racing-black/80 backdrop-blur-md animate-fade-in"
                onClick={onClose}
            />

            {/* Modal Content */}
            <div className="bg-surface w-full max-w-6xl max-h-[90vh] overflow-y-auto rounded-2xl relative z-10 animate-scale-in border border-white/10 shadow-2xl flex flex-col md:flex-row">
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 p-2 bg-black/20 hover:bg-white/10 rounded-full transition-colors z-20"
                >
                    <X className="w-6 h-6" />
                </button>

                {/* Left: Image Gallery */}
                <div className="w-full md:w-1/2 bg-racing-black/50 p-8 flex flex-col items-center justify-center relative overflow-hidden">
                    {/* Background Team Gradient */}
                    <div
                        className="absolute inset-0 opacity-10 pointer-events-none blur-3xl"
                        style={{ background: `radial-gradient(circle at center, ${team?.color}, transparent 70%)` }}
                    />

                    <img
                        src={product.image}
                        alt={product.name}
                        className="w-full max-w-md object-contain drop-shadow-2xl relative z-10 transition-transform hover:scale-105 duration-500"
                    />

                    <div className="mt-8 flex gap-4">
                        {[1, 2, 3].map((i) => (
                            <div key={i} className="w-20 h-20 border border-white/10 rounded-lg overflow-hidden cursor-pointer hover:border-neon-aqua transition-colors bg-surface">
                                <img src={product.image} className="w-full h-full object-cover opacity-50 hover:opacity-100 transition-opacity" />
                            </div>
                        ))}
                    </div>
                </div>

                {/* Right: Details */}
                <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col">
                    <div className="mb-auto">
                        <div className="flex items-center justify-between mb-2">
                            <span className="text-neon-aqua font-bold tracking-widest uppercase text-sm">
                                {team?.name}
                            </span>
                            <div className="flex text-yellow-500 text-sm">
                                <Star className="w-4 h-4 fill-current" />
                                <Star className="w-4 h-4 fill-current" />
                                <Star className="w-4 h-4 fill-current" />
                                <Star className="w-4 h-4 fill-current" />
                                <Star className="w-4 h-4 fill-current" />
                                <span className="text-gray-400 ml-2">(4.8)</span>
                            </div>
                        </div>

                        <h2 className="text-4xl font-bold leading-tight mb-4">{product.name}</h2>
                        <p className="text-3xl text-neon-aqua font-bold mb-6">${product.price}</p>

                        <p className="text-gray-300 leading-relaxed mb-8">
                            {product.description || "Experience the thrill of Formula 1 with this premium merchandise. officially licensed and designed for maximum performance and style."}
                        </p>

                        {/* Selectors */}
                        {product.category === 'Apparel' && (
                            <div className="mb-8">
                                <span className="block text-sm font-bold text-gray-500 mb-2">SELECT SIZE</span>
                                <div className="flex flex-wrap gap-2">
                                    {['XS', 'S', 'M', 'L', 'XL', 'XXL'].map((size) => (
                                        <button
                                            key={size}
                                            onClick={() => setSelectedSize(size)}
                                            className={`w-12 h-12 rounded-lg font-bold border transition-all ${selectedSize === size
                                                    ? 'border-neon-aqua bg-neon-aqua/10 text-neon-aqua'
                                                    : 'border-white/10 text-gray-400 hover:border-white/30'
                                                }`}
                                        >
                                            {size}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Quantity & Add */}
                        <div className="flex gap-4 mb-8">
                            <div className="flex items-center bg-racing-black rounded-lg border border-white/10 px-4">
                                <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="text-xl hover:text-neon-aqua">-</button>
                                <span className="w-12 text-center font-bold text-lg">{quantity}</span>
                                <button onClick={() => setQuantity(quantity + 1)} className="text-xl hover:text-neon-aqua">+</button>
                            </div>
                            <button
                                onClick={() => {
                                    addToCart(product, selectedSize, quantity);
                                    onClose();
                                }}
                                className="flex-1 bg-neon-aqua text-racing-black font-bold text-lg rounded-lg hover:bg-white transition-colors flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(95,225,198,0.3)] animate-pulse-glow"
                            >
                                <ShoppingCart className="w-5 h-5" /> ADD TO CART
                            </button>
                        </div>

                        {/* Features */}
                        <div className="grid grid-cols-2 gap-4 border-t border-white/10 pt-6">
                            <div className="flex items-center gap-3 text-sm text-gray-400">
                                <Award className="text-neon-aqua" /> Official Merchandise
                            </div>
                            <div className="flex items-center gap-3 text-sm text-gray-400">
                                <Zap className="text-neon-aqua" /> Fast Global Shipping
                            </div>
                            <div className="flex items-center gap-3 text-sm text-gray-400">
                                <Package className="text-neon-aqua" /> Premium Packaging
                            </div>
                            <div className="flex items-center gap-3 text-sm text-gray-400">
                                <Shield className="text-neon-aqua" /> 30-Day Returns
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductModal;
