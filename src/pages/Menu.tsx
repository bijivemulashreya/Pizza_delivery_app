import { useState, useEffect } from 'react';
import { supabase, Pizza } from '../lib/supabase';
import PizzaCard from '../components/PizzaCard';

interface MenuProps {
  onCustomizePizza: (pizza: Pizza) => void;
}

export default function Menu({ onCustomizePizza }: MenuProps) {
  const [pizzas, setPizzas] = useState<Pizza[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = [
    { id: 'all', name: 'All Pizzas' },
    { id: 'vegetarian', name: 'Vegetarian' },
    { id: 'meat-lovers', name: 'Meat Lovers' },
    { id: 'specialty', name: 'Specialty' },
  ];

  useEffect(() => {
    loadPizzas();
  }, [selectedCategory]);

  async function loadPizzas() {
    setLoading(true);
    try {
      let query = supabase.from('pizzas').select('*');

      if (selectedCategory !== 'all') {
        query = query.eq('category', selectedCategory);
      }

      const { data, error } = await query;

      if (error) throw error;
      setPizzas(data || []);
    } catch (error) {
      console.error('Error loading pizzas:', error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">Our Menu</h1>
          <p className="text-gray-600 text-lg">
            Choose from our wide variety of delicious pizzas
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-4 mb-8">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-6 py-2 rounded-full font-semibold transition ${
                selectedCategory === category.id
                  ? 'bg-red-600 text-white'
                  : 'bg-white text-gray-700 hover:bg-red-100'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-red-600"></div>
          </div>
        ) : pizzas.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg">No pizzas found in this category.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {pizzas.map((pizza) => (
              <PizzaCard
                key={pizza.id}
                pizza={pizza}
                onCustomize={onCustomizePizza}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
