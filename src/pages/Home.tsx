import { useState, useEffect } from 'react';
import { ChevronRight, Clock, Truck, Star } from 'lucide-react';
import { supabase, Pizza } from '../lib/supabase';
import PizzaCard from '../components/PizzaCard';

interface HomeProps {
  onNavigate: (page: string) => void;
  onCustomizePizza: (pizza: Pizza) => void;
}

export default function Home({ onNavigate, onCustomizePizza }: HomeProps) {
  const [featuredPizzas, setFeaturedPizzas] = useState<Pizza[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadFeaturedPizzas();
  }, []);

  async function loadFeaturedPizzas() {
    try {
      const { data, error } = await supabase
        .from('pizzas')
        .select('*')
        .eq('is_featured', true)
        .limit(4);

      if (error) throw error;
      setFeaturedPizzas(data || []);
    } catch (error) {
      console.error('Error loading featured pizzas:', error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen">
      <section className="bg-gradient-to-r from-red-600 to-red-700 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-4">
            Welcome to PizzaHub
          </h1>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Handcrafted pizzas made with fresh ingredients, delivered hot to your door in 30 minutes or less!
          </p>
          <button
            onClick={() => onNavigate('menu')}
            className="bg-white text-red-600 px-8 py-3 rounded-full font-bold text-lg hover:bg-yellow-300 hover:text-red-700 transition inline-flex items-center space-x-2"
          >
            <span>Order Now</span>
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </section>

      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-red-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="w-8 h-8 text-red-600" />
              </div>
              <h3 className="text-xl font-bold mb-2">Fast Delivery</h3>
              <p className="text-gray-600">
                Get your pizza delivered in 30 minutes or less
              </p>
            </div>
            <div className="text-center">
              <div className="bg-red-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="w-8 h-8 text-red-600" />
              </div>
              <h3 className="text-xl font-bold mb-2">Fresh Ingredients</h3>
              <p className="text-gray-600">
                Made with the finest, freshest ingredients daily
              </p>
            </div>
            <div className="text-center">
              <div className="bg-red-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Truck className="w-8 h-8 text-red-600" />
              </div>
              <h3 className="text-xl font-bold mb-2">Free Delivery</h3>
              <p className="text-gray-600">
                Free delivery on orders over $25
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">
              Featured Pizzas
            </h2>
            <p className="text-gray-600 text-lg">
              Try our most popular pizzas
            </p>
          </div>

          {loading ? (
            <div className="text-center py-12">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-red-600"></div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredPizzas.map((pizza) => (
                <PizzaCard
                  key={pizza.id}
                  pizza={pizza}
                  onCustomize={onCustomizePizza}
                />
              ))}
            </div>
          )}

          <div className="text-center mt-12">
            <button
              onClick={() => onNavigate('menu')}
              className="bg-red-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-red-700 transition inline-flex items-center space-x-2"
            >
              <span>View Full Menu</span>
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>

      <section className="bg-red-600 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Special Offer!
          </h2>
          <p className="text-xl mb-6">
            Get 20% off on your first order. Use code: FIRST20
          </p>
          <button
            onClick={() => onNavigate('menu')}
            className="bg-white text-red-600 px-8 py-3 rounded-full font-bold hover:bg-yellow-300 hover:text-red-700 transition"
          >
            Order Now
          </button>
        </div>
      </section>
    </div>
  );
}
