import { useState } from 'react';
import { CartProvider } from './context/CartContext';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Menu from './pages/Menu';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Confirmation from './pages/Confirmation';
import CustomizePizzaModal from './components/CustomizePizzaModal';
import { Pizza } from './lib/supabase';

type Page = 'home' | 'menu' | 'cart' | 'checkout' | 'confirmation';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [selectedPizza, setSelectedPizza] = useState<Pizza | null>(null);
  const [orderId, setOrderId] = useState<string>('');

  function handleNavigate(page: string) {
    setCurrentPage(page as Page);
  }

  function handleCustomizePizza(pizza: Pizza) {
    setSelectedPizza(pizza);
  }

  function handleCloseModal() {
    setSelectedPizza(null);
  }

  function handleOrderComplete(id: string) {
    setOrderId(id);
    setCurrentPage('confirmation');
  }

  return (
    <CartProvider>
      <div className="flex flex-col min-h-screen">
        <Header currentPage={currentPage} onNavigate={handleNavigate} />

        <main className="flex-1">
          {currentPage === 'home' && (
            <Home
              onNavigate={handleNavigate}
              onCustomizePizza={handleCustomizePizza}
            />
          )}
          {currentPage === 'menu' && (
            <Menu onCustomizePizza={handleCustomizePizza} />
          )}
          {currentPage === 'cart' && <Cart onNavigate={handleNavigate} />}
          {currentPage === 'checkout' && (
            <Checkout
              onNavigate={handleNavigate}
              onOrderComplete={handleOrderComplete}
            />
          )}
          {currentPage === 'confirmation' && (
            <Confirmation orderId={orderId} onNavigate={handleNavigate} />
          )}
        </main>

        <Footer />

        {selectedPizza && (
          <CustomizePizzaModal
            pizza={selectedPizza}
            onClose={handleCloseModal}
          />
        )}
      </div>
    </CartProvider>
  );
}

export default App;
