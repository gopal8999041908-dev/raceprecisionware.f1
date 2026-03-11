import { ShoppingCart } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { TEAMS } from '../data/teams';

const ProductCard = ({ product, onOpenModal }) => {
    const { addToCart } = useShop();
    const team = TEAMS.find(t => t.id === product.teamId);

    const handleAddToCart = (e) => {
        e.stopPropagation();
        addToCart(product);
    };

    return (
        <div
            className="group relative bg-surface rounded-xl overflow-hidden border border-white/5 hover:border-neon-aqua transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_10px_30px_rgba(0,0,0,0.5)] flex flex-col h-full"
            onClick={() => onOpenModal(product)}
        >
            {/* Badges */}
            {product.badge && (
                <div className="absolute top-3 right-3 z-20">
                    <span className={`
            px-3 py-1 text-xs font-bold tracking-wider rounded-sm shadow-lg
            ${product.badge === 'NEW' ? 'bg-neon-aqua text-racing-black' : ''}
            ${product.badge === 'LIMITED' ? 'bg-alert-coral text-white' : ''}
            ${product.badge === 'PREMIUM' ? 'bg-white text-racing-black' : ''}
            ${product.badge === 'BESTSELLER' ? 'bg-purple-500 text-white' : ''}
          `}>
                        {product.badge}
                    </span>
                </div>
            )}

            {/* Image Container */}
            <div className="relative aspect-[4/5] overflow-hidden bg-white/5">
                <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                {/* Overlay Gradient on Hover */}
                <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-30 transition-opacity duration-300"
                    style={{ background: `linear-gradient(to top, ${team?.color || '#000'}, transparent)` }}
                />

                {/* Quick Add Button (appears on hover) */}
                <button
                    onClick={handleAddToCart}
                    className="absolute bottom-4 left-4 right-4 bg-neon-aqua text-racing-black font-bold py-3 translate-y-full opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center gap-2 shadow-lg"
                >
                    <ShoppingCart className="w-4 h-4" /> ADD TO CART
                </button>
            </div>

            {/* Content */}
            <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                    <div className="text-xs font-bold tracking-widest text-gray-500 mb-1 uppercase">
                        {team?.name || 'F1 EXCLUSIVE'}
                    </div>
                    <h3 className="text-lg font-bold text-white leading-tight mb-2 group-hover:text-neon-aqua transition-colors line-clamp-2">
                        {product.name}
                    </h3>
                </div>

                <div className="mt-4 flex items-center justify-between">
                    <span className="text-2xl font-bold text-neon-aqua">
                        ${product.price}
                    </span>
                    <div className="flex gap-1">
                        {[1, 2, 3, 4, 5].map((star) => (
                            <div key={star} className="w-1 h-1 rounded-full bg-gray-600 group-hover:bg-alert-coral transition-colors" />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;
