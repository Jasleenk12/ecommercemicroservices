import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api/client';
import { formatPrice } from '../utils/format';

const STATUS_COLORS = {
  confirmed: 'bg-blue-100 text-blue-700',
  processing: 'bg-yellow-100 text-yellow-700',
  shipped: 'bg-purple-100 text-purple-700',
  delivered: 'bg-green-100 text-green-700',
  cancelled: 'bg-red-100 text-red-700',
};

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .getOrders()
      .then(setOrders)
      .catch(() => setOrders([]))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center py-24">
        <div className="animate-spin h-10 w-10 border-4 border-orange-500 border-t-transparent rounded-full" />
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6">My Orders</h1>

      {orders.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-xl border">
          <span className="text-5xl">📦</span>
          <p className="text-gray-500 mt-4">No orders yet</p>
          <Link to="/products" className="text-orange-600 font-semibold mt-4 inline-block hover:underline">
            Start Shopping
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <div key={order._id} className="bg-white rounded-xl border shadow-sm overflow-hidden">
              <div className="bg-gray-50 px-5 py-3 flex flex-wrap justify-between gap-2 text-sm">
                <div>
                  <span className="text-gray-500">Order </span>
                  <span className="font-mono font-bold text-orange-600">{order.orderNumber}</span>
                </div>
                <div className="text-gray-500">
                  {new Date(order.createdAt).toLocaleDateString('en-IN', {
                    day: 'numeric',
                    month: 'short',
                    year: 'numeric',
                  })}
                </div>
                <span
                  className={`px-2 py-0.5 rounded text-xs font-semibold capitalize ${
                    STATUS_COLORS[order.status] || 'bg-gray-100'
                  }`}
                >
                  {order.status}
                </span>
              </div>

              <div className="p-5">
                <div className="flex gap-3 overflow-x-auto pb-2">
                  {order.items.slice(0, 4).map((item) => (
                    <img
                      key={item.productId}
                      src={item.image}
                      alt={item.name}
                      className="w-16 h-16 object-cover rounded border shrink-0"
                    />
                  ))}
                  {order.items.length > 4 && (
                    <div className="w-16 h-16 rounded border bg-gray-100 flex items-center justify-center text-sm text-gray-500 shrink-0">
                      +{order.items.length - 4}
                    </div>
                  )}
                </div>
                <div className="flex justify-between items-center mt-4">
                  <p className="text-sm text-gray-600">
                    {order.items.length} item(s) · {order.paymentMethod?.toUpperCase()}
                  </p>
                  <p className="font-bold text-lg">{formatPrice(order.total)}</p>
                </div>
                <p className="text-xs text-gray-500 mt-2">
                  Deliver to: {order.shippingAddress?.fullName},{' '}
                  {order.shippingAddress?.addressLine}, {order.shippingAddress?.city}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
