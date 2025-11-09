import { ShoppingCart, Pizza } from 'lucide-react';
import { useCart } from '../context/CartContext';

interface HeaderProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export default function Header({ currentPage, onNavigate }: HeaderProps) {
  const { getCartCount } = useCart();
  const cartCount = getCartCount();

  return (
    <header className="bg-red-600 text-white shadow-lg">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div
            className="flex items-center space-x-2 cursor-pointer"
            onClick={() => onNavigate('home')}
          >
            <Pizza className="w-8 h-8" />
            <h1 className="text-2xl font-bold">PizzaHub</h1>
          </div>

          <nav className="hidden md:flex space-x-6">
            <button
              onClick={() => onNavigate('home')}
              className={`hover:text-yellow-300 transition ${
                currentPage === 'home' ? 'text-yellow-300 font-semibold' : ''
              }`}
            >
              Home
            </button>
            <button
              onClick={() => onNavigate('menu')}
              className={`hover:text-yellow-300 transition ${
                currentPage === 'menu' ? 'text-yellow-300 font-semibold' : ''
              }`}
            >
              Menu
            </button>
            <button
              onClick={() => onNavigate('cart')}
              className={`hover:text-yellow-300 transition ${
                currentPage === 'cart' ? 'text-yellow-300 font-semibold' : ''
              }`}
            >
              Cart
            </button>
          </nav>

          <button
            onClick={() => onNavigate('cart')}
            className="relative bg-white text-red-600 px-4 py-2 rounded-full font-semibold hover:bg-yellow-300 hover:text-red-700 transition flex items-center space-x-2"
          >
            <ShoppingCart className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-yellow-400 text-red-700 rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold">
                {cartCount}
              </span>
            )}
            <span className="hidden sm:inline">Cart</span>
          </button>
        </div>
      </div>
    </header>
  );
}
