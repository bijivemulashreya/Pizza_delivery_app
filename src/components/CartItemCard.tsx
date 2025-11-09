import { Minus, Plus, Trash2 } from 'lucide-react';
import { CartItem } from '../lib/supabase';

interface CartItemCardProps {
  item: CartItem;
  onUpdateQuantity: (id: string, quantity: number) => void;
  onRemove: (id: string) => void;
}

export default function CartItemCard({
  item,
  onUpdateQuantity,
  onRemove,
}: CartItemCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-md p-4 flex flex-col sm:flex-row gap-4">
      <img
        src={item.pizza.image_url}
        alt={item.pizza.name}
        className="w-full sm:w-24 h-24 object-cover rounded"
      />
      <div className="flex-1">
        <h3 className="text-lg font-bold text-gray-800">{item.pizza.name}</h3>
        <p className="text-sm text-gray-600">
          Size: <span className="font-semibold capitalize">{item.size}</span> |
          Crust: <span className="font-semibold capitalize">{item.crustType}</span>
        </p>
        {item.toppings.length > 0 && (
          <p className="text-sm text-gray-600">
            Toppings: {item.toppings.map((t) => t.name).join(', ')}
          </p>
        )}
        <p className="text-lg font-bold text-red-600 mt-2">
          ${(item.price * item.quantity).toFixed(2)}
        </p>
      </div>
      <div className="flex sm:flex-col items-center justify-between sm:justify-center gap-2">
        <div className="flex items-center space-x-2">
          <button
            onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
            className="bg-gray-200 p-1 rounded hover:bg-gray-300 transition"
          >
            <Minus className="w-4 h-4" />
          </button>
          <span className="font-semibold w-8 text-center">{item.quantity}</span>
          <button
            onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
            className="bg-gray-200 p-1 rounded hover:bg-gray-300 transition"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>
        <button
          onClick={() => onRemove(item.id)}
          className="bg-red-100 text-red-600 p-2 rounded hover:bg-red-200 transition"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
