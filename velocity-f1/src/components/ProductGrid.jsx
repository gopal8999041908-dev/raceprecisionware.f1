import ProductCard from './ProductCard';

const ProductGrid = ({ products, title, onOpenModal }) => {
    if (products.length === 0) return null;

    return (
        <section className="py-20 bg-racing-black">
            <div className="container mx-auto px-4 md:px-8">
                {title && (
                    <h2 className="text-4xl md:text-5xl font-bold mb-12 tracking-tighter flex items-center gap-4">
                        {title}
                    </h2>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
                    {products.map((product, index) => (
                        <div
                            key={product.id}
                            className="animate-fade-in"
                            style={{ animationDelay: `${index * 0.05}s` }}
                        >
                            <ProductCard product={product} onOpenModal={onOpenModal} />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ProductGrid;
