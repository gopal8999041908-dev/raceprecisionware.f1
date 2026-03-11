import { useState, useMemo } from 'react';
import { ShopProvider } from './context/ShopContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TeamGrid from './components/TeamGrid';
import ProductGrid from './components/ProductGrid';
import ProductModal from './components/ProductModal';
import CartSidebar from './components/CartSidebar';
import Footer from './components/Footer';
import { TEAMS } from './data/teams';
import { PRODUCTS } from './data/products';
import { ChevronRight } from 'lucide-react';

function App() {
  const [currentView, setCurrentView] = useState('home'); // home, team, apparel, models, collectibles
  const [selectedTeamId, setSelectedTeamId] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const handleTeamSelect = (teamId) => {
    setSelectedTeamId(teamId);
    setCurrentView('team');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenModal = (product) => {
    setSelectedProduct(product);
  };

  const handleCloseModal = () => {
    setSelectedProduct(null);
  };

  // Filter Products Logic
  const filteredProducts = useMemo(() => {
    if (currentView === 'home') {
      return PRODUCTS.filter(p => p.featured);
    }
    if (currentView === 'team' && selectedTeamId) {
      return PRODUCTS.filter(p => p.teamId === selectedTeamId);
    }
    if (['apparel', 'models', 'collectibles'].includes(currentView)) {
      return PRODUCTS.filter(p => p.category.toLowerCase() === currentView);
    }
    return PRODUCTS;
  }, [currentView, selectedTeamId]);

  const selectedTeam = TEAMS.find(t => t.id === selectedTeamId);

  return (
    <ShopProvider>
      <div className="min-h-screen bg-racing-black text-white selection:bg-neon-aqua selection:text-racing-black overflow-x-hidden">
        <Navbar currentView={currentView} setCurrentView={setCurrentView} />
        <CartSidebar />

        {/* Product Modal */}
        {selectedProduct && (
          <ProductModal product={selectedProduct} onClose={handleCloseModal} />
        )}

        {/* HOME VIEW */}
        {currentView === 'home' && (
          <>
            <Hero setCurrentView={setCurrentView} />
            <TeamGrid onTeamSelect={handleTeamSelect} />
            <ProductGrid
              products={filteredProducts}
              title="FEATURED COLLECTION"
              onOpenModal={handleOpenModal}
            />
          </>
        )}

        {/* TEAM VIEW */}
        {currentView === 'team' && selectedTeam && (
          <div className="pt-20 animate-fade-in">
            {/* Team Hero */}
            <div className="relative h-[40vh] min-h-[300px] flex items-center overflow-hidden">
              <div
                className="absolute inset-0 z-0 bg-cover bg-center"
                style={{
                  background: `linear-gradient(to right, ${selectedTeam.color}, #0D1B2A)`,
                  opacity: 0.8
                }}
              />
              <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-30 mix-blend-overlay"></div>

              <div className="container mx-auto px-4 md:px-8 relative z-10 flex flex-col md:flex-row items-center justify-between">
                <div className="mb-6 md:mb-0">
                  <div className="flex items-center gap-2 text-gray-400 text-sm font-bold tracking-widest mb-4">
                    <span className="cursor-pointer hover:text-white" onClick={() => setCurrentView('home')}>HOME</span>
                    <ChevronRight className="w-4 h-4" />
                    <span>TEAMS</span>
                    <ChevronRight className="w-4 h-4" />
                    <span className="text-neon-aqua">{selectedTeam.name.toUpperCase()}</span>
                  </div>
                  <h1 className="text-5xl md:text-7xl font-bold tracking-tighter">{selectedTeam.name}</h1>
                </div>

                <div
                  className="w-32 h-32 md:w-48 md:h-48 rounded-full bg-white flex items-center justify-center shadow-2xl animate-scale-in overflow-hidden p-6"
                >
                  <img src={selectedTeam.logo} alt={selectedTeam.name} className="w-full h-full object-contain" />
                </div>
              </div>
            </div>

            {/* Team Products */}
            <ProductGrid
              products={filteredProducts}
              onOpenModal={handleOpenModal}
            />
          </div>
        )}

        {/* CATEGORY VIEWS */}
        {['apparel', 'models', 'collectibles'].includes(currentView) && (
          <div className="pt-32 animate-fade-in">
            <div className="container mx-auto px-4 md:px-8 mb-8">
              <h1 className="text-5xl md:text-6xl font-bold tracking-tighter uppercase mb-2">
                {currentView}
              </h1>
              <p className="text-gray-400 max-w-2xl">
                Explore our premium collection of {currentView}. Designed for the ultimate fan.
              </p>
            </div>
            <ProductGrid
              products={filteredProducts}
              onOpenModal={handleOpenModal}
            />
          </div>
        )}

        <Footer />
      </div>
    </ShopProvider>
  );
}

export default App;
