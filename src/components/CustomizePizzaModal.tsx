import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { supabase, Pizza, Topping, CartItem } from '../lib/supabase';
import { useCart } from '../context/CartContext';

interface CustomizePizzaModalProps {
  pizza: Pizza;
  onClose: () => void;
}

const SIZE_MULTIPLIERS = {
  small: 0.8,
  medium: 1.0,
  large: 1.3,
};

const CRUST_PRICES = {
  thin: 0,
  thick: 1.5,
  stuffed: 3.0,
};

export default function CustomizePizzaModal({
  pizza,
  onClose,
}: CustomizePizzaModalProps) {
  const [size, setSize] = useState<'small' | 'medium' | 'large'>('medium');
  const [crustType, setCrustType] = useState<'thin' | 'thick' | 'stuffed'>('thin');
  const [selectedToppings, setSelectedToppings] = useState<Topping[]>([]);
  const [availableToppings, setAvailableToppings] = useState<Topping[]>([]);
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();

  useEffect(() => {
    loadToppings();
  }, []);

  async function loadToppings() {
    try {
      const { data, error } = await supabase.from('toppings').select('*');
      if (error) throw error;
      setAvailableToppings(data || []);
    } catch (error) {
      console.error('Error loading toppings:', error);
    }
  }

  function toggleTopping(topping: Topping) {
    setSelectedToppings((prev) => {
      const exists = prev.find((t) => t.id === topping.id);
      if (exists) {
        return prev.filter((t) => t.id !== topping.id);
      }
      return [...prev, topping];
    });
  }

  function calculatePrice() {
    const basePrice = pizza.base_price * SIZE_MULTIPLIERS[size];
    const crustPrice = CRUST_PRICES[crustType];
    const toppingsPrice = selectedToppings.reduce(
      (sum, topping) => sum + topping.price,
      0
    );
    return basePrice + crustPrice + toppingsPrice;
  }

  function handleAddToCart() {
    const cartItem: CartItem = {
      id: `${pizza.id}-${Date.now()}`,
      pizza,
      size,
      crustType,
      toppings: selectedToppings,
      quantity,
      price: calculatePrice(),
    };
    addToCart(cartItem);
    onClose();
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b px-6 py-4 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-800">Customize Your Pizza</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 transition"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <img
                src={pizza.image_url}
                alt={pizza.name}
                className="w-full h-64 object-cover rounded-lg"
              />
              <h3 className="text-2xl font-bold mt-4">{pizza.name}</h3>
              <p className="text-gray-600 mt-2">{pizza.description}</p>
            </div>

            <div className="space-y-6">
              <div>
                <label className="block text-lg font-semibold mb-3">
                  Choose Size
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {(['small', 'medium', 'large'] as const).map((s) => (
                    <button
                      key={s}
                      onClick={() => setSize(s)}
                      className={`py-3 px-4 rounded-lg border-2 font-semibold transition ${
                        size === s
                          ? 'border-red-600 bg-red-50 text-red-600'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <div className="capitalize">{s}</div>
                      <div className="text-xs text-gray-500">
                        ${(pizza.base_price * SIZE_MULTIPLIERS[s]).toFixed(2)}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-lg font-semibold mb-3">
                  Choose Crust
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {(['thin', 'thick', 'stuffed'] as const).map((c) => (
                    <button
                      key={c}
                      onClick={() => setCrustType(c)}
                      className={`py-3 px-4 rounded-lg border-2 font-semibold transition ${
                        crustType === c
                          ? 'border-red-600 bg-red-50 text-red-600'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <div className="capitalize">{c}</div>
                      <div className="text-xs text-gray-500">
                        {CRUST_PRICES[c] > 0 ? `+$${CRUST_PRICES[c].toFixed(2)}` : 'Free'}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-lg font-semibold mb-3">
                  Add Toppings
                </label>
                <div className="grid grid-cols-2 gap-2 max-h-48 overflow-y-auto">
                  {availableToppings.map((topping) => {
                    const isSelected = selectedToppings.some(
                      (t) => t.id === topping.id
                    );
                    return (
                      <button
                        key={topping.id}
                        onClick={() => toggleTopping(topping)}
                        className={`py-2 px-3 rounded-lg border-2 text-sm font-medium transition ${
                          isSelected
                            ? 'border-red-600 bg-red-50 text-red-600'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <div>{topping.name}</div>
                        <div className="text-xs text-gray-500">
                          +${topping.price.toFixed(2)}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="block text-lg font-semibold mb-3">
                  Quantity
                </label>
                <div className="flex items-center space-x-4">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="bg-gray-200 w-10 h-10 rounded-lg hover:bg-gray-300 transition font-bold"
                  >
                    -
                  </button>
                  <span className="text-xl font-semibold w-12 text-center">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="bg-gray-200 w-10 h-10 rounded-lg hover:bg-gray-300 transition font-bold"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-center sm:text-left">
              <div className="text-sm text-gray-600">Total Price</div>
              <div className="text-3xl font-bold text-red-600">
                ${(calculatePrice() * quantity).toFixed(2)}
              </div>
            </div>
            <button
              onClick={handleAddToCart}
              className="w-full sm:w-auto bg-red-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-red-700 transition"
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
