import { createContext, useContext, useState, useEffect } from 'react';

const ShopContext = createContext();

export const useShop = () => useContext(ShopContext);

export const ShopProvider = ({ children }) => {
    const [cart, setCart] = useState([]);
    const [isCartOpen, setIsCartOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [categoryFilter, setCategoryFilter] = useState('ALL');

    // Load cart from local storage on init
    useEffect(() => {
        const savedCart = localStorage.getItem('velocity-cart');
        if (savedCart) {
            setCart(JSON.parse(savedCart));
        }
    }, []);

    // Save cart to local storage on change
    useEffect(() => {
        localStorage.setItem('velocity-cart', JSON.stringify(cart));
    }, [cart]);

    const addToCart = (product, size = 'M', quantity = 1) => {
        setCart((prev) => {
            const existingItemIndex = prev.findIndex(
                (item) => item.product.id === product.id && item.size === size
            );

            if (existingItemIndex > -1) {
                const newCart = [...prev];
                newCart[existingItemIndex].quantity += quantity;
                return newCart;
            } else {
                return [...prev, { product, size, quantity, id: Date.now() }]; // unique ID for cart item
            }
        });
        setIsCartOpen(true);
    };

    const removeFromCart = (cartItemId) => {
        setCart((prev) => prev.filter((item) => item.id !== cartItemId));
    };

    const updateQuantity = (cartItemId, delta) => {
        setCart((prev) =>
            prev.map((item) => {
                if (item.id === cartItemId) {
                    const newQuantity = Math.max(1, item.quantity + delta);
                    return { ...item, quantity: newQuantity };
                }
                return item;
            })
        );
    };

    const toggleCart = () => setIsCartOpen((prev) => !prev);
    const clearCart = () => setCart([]);

    const subtotal = cart.reduce(
        (total, item) => total + item.product.price * item.quantity,
        0
    );

    return (
        <ShopContext.Provider
            value={{
                cart,
                isCartOpen,
                searchQuery,
                categoryFilter,
                setSearchQuery,
                setCategoryFilter,
                addToCart,
                removeFromCart,
                updateQuantity,
                toggleCart,
                clearCart,
                subtotal,
            }}
        >
            {children}
        </ShopContext.Provider>
    );
};
