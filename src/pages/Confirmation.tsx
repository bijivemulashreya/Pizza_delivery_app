import { useState, useEffect } from 'react';
import { CheckCircle, Clock } from 'lucide-react';
import { supabase, Order } from '../lib/supabase';

interface ConfirmationProps {
  orderId: string;
  onNavigate: (page: string) => void;
}

export default function Confirmation({ orderId, onNavigate }: ConfirmationProps) {
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadOrder();
  }, [orderId]);

  async function loadOrder() {
    try {
      const { data, error } = await supabase
        .from('orders')
        .select('*')
        .eq('id', orderId)
        .maybeSingle();

      if (error) throw error;
      setOrder(data);
    } catch (error) {
      console.error('Error loading order:', error);
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-red-600"></div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-xl text-gray-600 mb-4">Order not found</p>
          <button
            onClick={() => onNavigate('home')}
            className="bg-red-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-red-700 transition"
          >
            Go to Home
          </button>
        </div>
      </div>
    );
  }

  const estimatedTime = new Date(order.estimated_delivery_time);

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-lg shadow-md p-8 text-center">
            <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-12 h-12 text-green-600" />
            </div>

            <h1 className="text-3xl font-bold text-gray-800 mb-2">
              Order Confirmed!
            </h1>
            <p className="text-gray-600 mb-8">
              Thank you for your order. We're preparing your delicious pizza!
            </p>

            <div className="bg-gray-50 rounded-lg p-6 mb-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
                <div>
                  <h3 className="text-sm font-semibold text-gray-500 mb-1">
                    Order ID
                  </h3>
                  <p className="text-lg font-mono text-gray-800">
                    {order.id.slice(0, 8).toUpperCase()}
                  </p>
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-gray-500 mb-1">
                    Total Amount
                  </h3>
                  <p className="text-lg font-bold text-red-600">
                    ${order.total_amount.toFixed(2)}
                  </p>
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-gray-500 mb-1">
                    Customer Name
                  </h3>
                  <p className="text-lg text-gray-800">{order.customer_name}</p>
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-gray-500 mb-1">
                    Payment Method
                  </h3>
                  <p className="text-lg text-gray-800 capitalize">
                    {order.payment_method}
                  </p>
                </div>

                <div className="md:col-span-2">
                  <h3 className="text-sm font-semibold text-gray-500 mb-1">
                    Delivery Address
                  </h3>
                  <p className="text-lg text-gray-800">{order.delivery_address}</p>
                </div>
              </div>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-8">
              <div className="flex items-center justify-center space-x-3 mb-2">
                <Clock className="w-6 h-6 text-blue-600" />
                <h3 className="text-lg font-semibold text-gray-800">
                  Estimated Delivery Time
                </h3>
              </div>
              <p className="text-2xl font-bold text-blue-600">
                {estimatedTime.toLocaleTimeString('en-US', {
                  hour: 'numeric',
                  minute: '2-digit',
                  hour12: true,
                })}
              </p>
              <p className="text-sm text-gray-600 mt-1">
                Approximately 30 minutes from now
              </p>
            </div>

            <div className="space-y-3">
              <p className="text-gray-600">
                You will receive a confirmation email at{' '}
                <span className="font-semibold">{order.customer_email}</span>
              </p>
              <p className="text-gray-600">
                We'll call you at{' '}
                <span className="font-semibold">{order.customer_phone}</span> if
                there are any updates.
              </p>
            </div>

            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => onNavigate('home')}
                className="bg-gray-200 text-gray-700 px-8 py-3 rounded-lg font-semibold hover:bg-gray-300 transition"
              >
                Back to Home
              </button>
              <button
                onClick={() => onNavigate('menu')}
                className="bg-red-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-red-700 transition"
              >
                Order Again
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
