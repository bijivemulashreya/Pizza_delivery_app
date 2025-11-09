import { Pizza } from '../lib/supabase';

interface PizzaCardProps {
  pizza: Pizza;
  onCustomize: (pizza: Pizza) => void;
}

export default function PizzaCard({ pizza, onCustomize }: PizzaCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 transform hover:-translate-y-1">
      <div className="relative h-48 overflow-hidden">
        <img
          src={pizza.image_url}
          alt={pizza.name}
          className="w-full h-full object-cover"
        />
        {pizza.is_featured && (
          <div className="absolute top-2 right-2 bg-yellow-400 text-red-700 px-3 py-1 rounded-full text-xs font-bold">
            Featured
          </div>
        )}
      </div>
      <div className="p-4">
        <h3 className="text-xl font-bold text-gray-800 mb-2">{pizza.name}</h3>
        <p className="text-gray-600 text-sm mb-4">{pizza.description}</p>
        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold text-red-600">
            ${pizza.base_price.toFixed(2)}
          </span>
          <button
            onClick={() => onCustomize(pizza)}
            className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition font-semibold"
          >
            Customize
          </button>
        </div>
      </div>
    </div>
  );
}
