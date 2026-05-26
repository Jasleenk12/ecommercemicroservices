import { Link, useLocation, useParams } from 'react-router-dom';
import { formatPrice } from '../utils/format';

export default function OrderSuccess() {
  const { orderNumber } = useParams();
  const location = useLocation();
  const order = location.state?.order;

  return (
    <div className="max-w-2xl mx-auto px-4 py-16 text-center">
      <div className="bg-white rounded-2xl shadow-lg border p-10">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto text-4xl">
          ✓
        </div>
        <h1 className="text-2xl font-bold text-gray-900 mt-6">Order Placed Successfully!</h1>
        <p className="text-gray-500 mt-2">Thank you for shopping with ShopEase</p>

        <div className="mt-8 bg-gray-50 rounded-xl p-6 text-left space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-500">Order ID</span>
            <span className="font-mono font-bold text-orange-600">{orderNumber}</span>
          </div>
          {order && (
            <>
              <div className="flex justify-between">
                <span className="text-gray-500">Total Paid</span>
                <span className="font-bold">{formatPrice(order.total)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Payment</span>
                <span className="uppercase">{order.paymentMethod}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Delivery to</span>
                <span className="text-right">
                  {order.shippingAddress?.city}, {order.shippingAddress?.pincode}
                </span>
              </div>
            </>
          )}
        </div>

        <p className="text-sm text-gray-500 mt-6">
          Estimated delivery: 3–5 business days. You will receive SMS updates on your phone.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 mt-8 justify-center">
          <Link
            to="/orders"
            className="bg-orange-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-orange-600"
          >
            View My Orders
          </Link>
          <Link
            to="/products"
            className="border border-orange-500 text-orange-600 px-6 py-3 rounded-lg font-semibold hover:bg-orange-50"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}
