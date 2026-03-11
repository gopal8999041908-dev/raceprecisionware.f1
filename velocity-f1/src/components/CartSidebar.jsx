import { X, Minus, Plus, Trash2, ShoppingBag } from 'lucide-react';
import { useShop } from '../context/ShopContext';

const CartSidebar = () => {
    const {
        isCartOpen,
        toggleCart,
        cart,
        removeFromCart,
        updateQuantity,
        subtotal
    } = useShop();

    return (
        <>
            {/* Backdrop */}
            <div
                className={`fixed inset-0 bg-black/60 backdrop-blur-sm z-[60] transition-opacity duration-300 ${isCartOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
                    }`}
                onClick={toggleCart}
            />

            {/* Sidebar */}
            <div
                className={`fixed top-0 right-0 h-full w-full md:w-[480px] bg-surface border-l border-white/10 z-[70] transform transition-transform duration-300 ease-out flex flex-col ${isCartOpen ? 'translate-x-0' : 'translate-x-full'
                    }`}
            >
                {/* Header */}
                <div className="p-6 border-b border-white/10 flex items-center justify-between bg-racing-black/50">
                    <h2 className="text-2xl font-bold tracking-wider flex items-center gap-2">
                        YOUR CART <span className="text-neon-aqua font-normal text-lg">({cart.length})</span>
                    </h2>
                    <button
                        onClick={toggleCart}
                        className="p-2 hover:bg-white/10 rounded-full transition-colors"
                    >
                        <X className="w-6 h-6" />
                    </button>
                </div>

                {/* Cart Items */}
                <div className="flex-1 overflow-y-auto p-6 space-y-6">
                    {cart.length === 0 ? (
                        <div className="h-full flex flex-col items-center justify-center text-center text-gray-400">
                            <ShoppingBag className="w-16 h-16 mb-4 text-neon-aqua/20" />
                            <p className="text-xl font-light">Your cart is empty</p>
                            <button
                                onClick={toggleCart}
                                className="mt-6 px-8 py-3 bg-neon-aqua/10 text-neon-aqua border border-neon-aqua hover:bg-neon-aqua hover:text-racing-black transition-all font-bold tracking-widest"
                            >
                                START SHOPPING
                            </button>
                        </div>
                    ) : (
                        cart.map((item) => (
                            <div key={item.id} className="flex gap-4 p-4 bg-racing-black/40 border border-white/5 rounded-lg animate-fade-in group hover:border-neon-aqua/30 transition-colors">
                                {/* Product Image */}
                                <div className="w-24 h-24 bg-white/5 rounded-md overflow-hidden flex-shrink-0 relative">
                                    <img
                                        src={item.product.image}
                                        alt={item.product.name}
                                        className="w-full h-full object-cover"
                                    />
                                </div>

                                {/* Details */}
                                <div className="flex-1 flex flex-col justify-between">
                                    <div>
                                        <div className="flex justify-between items-start">
                                            <h3 className="font-bold text-lg leading-tight pr-4">{item.product.name}</h3>
                                            <button
                                                onClick={() => removeFromCart(item.id)}
                                                className="text-gray-500 hover:text-alert-coral transition-colors"
                                            >
                                                <Trash2 className="w-5 h-5" />
                                            </button>
                                        </div>
                                        <p className="text-gray-400 text-sm mt-1">{item.size} | {item.quantity} x ${item.product.price}</p>
                                    </div>

                                    <div className="flex items-center justify-between mt-4">
                                        <div className="flex items-center gap-3 bg-racing-black rounded-full px-3 py-1 border border-white/10">
                                            <button
                                                onClick={() => updateQuantity(item.id, -1)}
                                                className="p-1 hover:text-neon-aqua disabled:opacity-50"
                                                disabled={item.quantity <= 1}
                                            >
                                                <Minus className="w-4 h-4" />
                                            </button>
                                            <span className="font-mono text-sm w-4 text-center">{item.quantity}</span>
                                            <button
                                                onClick={() => updateQuantity(item.id, 1)}
                                                className="p-1 hover:text-neon-aqua"
                                            >
                                                <Plus className="w-4 h-4" />
                                            </button>
                                        </div>
                                        <div className="font-bold text-neon-aqua text-xl">
                                            ${(item.product.price * item.quantity).toFixed(2)}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                {/* Footer */}
                {cart.length > 0 && (
                    <div className="p-6 border-t border-white/10 bg-racing-black/80 backdrop-blur-md">
                        <div className="flex justify-between items-center mb-4 text-gray-400">
                            <span>Subtotal</span>
                            <span className="text-white font-bold text-xl">${subtotal.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between items-center mb-6 text-gray-400">
                            <span>Shipping</span>
                            <span className="text-neon-aqua font-bold">FREE</span>
                        </div>

                        <button className="w-full py-4 bg-neon-aqua text-racing-black font-bold text-lg tracking-widest hover:bg-white transition-colors shadow-[0_0_20px_rgba(95,225,198,0.3)] animate-pulse-glow">
                            CHECKOUT
                        </button>
                    </div>
                )}
            </div>
        </>
    );
};

export default CartSidebar;
