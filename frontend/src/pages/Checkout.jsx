import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../api/client';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../utils/format';

export default function Checkout() {
  const navigate = useNavigate();
  const { refreshCart } = useCart();
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    addressLine: '',
    city: '',
    pincode: '',
    paymentMethod: 'cod',
  });

  useEffect(() => {
    api
      .getCart()
      .then((data) => {
        setCart(data);
        if (!data.items?.length) navigate('/cart');
      })
      .catch(() => navigate('/cart'))
      .finally(() => setLoading(false));
  }, [navigate]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);

    try {
      const result = await api.checkout(form);
      await refreshCart();
      navigate(`/order-success/${result.order.orderNumber}`, {
        state: { order: result.order },
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center py-24">
        <div className="animate-spin h-10 w-10 border-4 border-orange-500 border-t-transparent rounded-full" />
      </div>
    );
  }

  const subtotal = cart?.total || 0;
  const shipping = subtotal >= 499 ? 0 : 49;
  const total = subtotal + shipping;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6">Checkout</h1>

      <div className="grid lg:grid-cols-5 gap-8">
        <form onSubmit={handleSubmit} className="lg:col-span-3 space-y-6">
          <section className="bg-white rounded-xl border p-6 shadow-sm">
            <h2 className="font-bold text-lg mb-4">Delivery Address</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                <input
                  name="fullName"
                  value={form.fullName}
                  onChange={handleChange}
                  required
                  className="w-full border rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-orange-500 outline-none"
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                <input
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  required
                  pattern="[0-9]{10}"
                  className="w-full border rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-orange-500 outline-none"
                  placeholder="9876543210"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Pincode</label>
                <input
                  name="pincode"
                  value={form.pincode}
                  onChange={handleChange}
                  required
                  pattern="[0-9]{6}"
                  className="w-full border rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-orange-500 outline-none"
                  placeholder="110001"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
                <textarea
                  name="addressLine"
                  value={form.addressLine}
                  onChange={handleChange}
                  required
                  rows={2}
                  className="w-full border rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-orange-500 outline-none"
                  placeholder="House no., Street, Area"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">City</label>
                <input
                  name="city"
                  value={form.city}
                  onChange={handleChange}
                  required
                  className="w-full border rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-orange-500 outline-none"
                  placeholder="New Delhi"
                />
              </div>
            </div>
          </section>

          <section className="bg-white rounded-xl border p-6 shadow-sm">
            <h2 className="font-bold text-lg mb-4">Payment Method</h2>
            <div className="space-y-3">
              {[
                { id: 'cod', label: 'Cash on Delivery', desc: 'Pay when your order arrives' },
                { id: 'upi', label: 'UPI', desc: 'Google Pay, PhonePe, Paytm' },
                { id: 'card', label: 'Credit / Debit Card', desc: 'Visa, Mastercard, RuPay' },
              ].map((m) => (
                <label
                  key={m.id}
                  className={`flex items-start gap-3 p-4 border rounded-lg cursor-pointer transition ${
                    form.paymentMethod === m.id ? 'border-orange-500 bg-orange-50' : 'hover:border-gray-300'
                  }`}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    value={m.id}
                    checked={form.paymentMethod === m.id}
                    onChange={handleChange}
                    className="mt-1"
                  />
                  <div>
                    <p className="font-semibold">{m.label}</p>
                    <p className="text-sm text-gray-500">{m.desc}</p>
                  </div>
                </label>
              ))}
            </div>
          </section>

          {error && <div className="bg-red-50 text-red-600 p-4 rounded-lg">{error}</div>}

          <button
            type="submit"
            disabled={submitting}
            className="w-full bg-orange-500 hover:bg-orange-600 disabled:bg-gray-400 text-white font-bold py-4 rounded-lg text-lg transition"
          >
            {submitting ? 'Placing Order...' : `Place Order — ${formatPrice(total)}`}
          </button>
        </form>

        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl border p-6 shadow-sm sticky top-28">
            <h2 className="font-bold mb-4">Your Items ({cart?.items?.length})</h2>
            <div className="space-y-3 max-h-64 overflow-y-auto">
              {cart?.items?.map((item) => (
                <div key={item.productId} className="flex gap-3 text-sm">
                  <img src={item.image} alt="" className="w-12 h-12 object-cover rounded" />
                  <div className="flex-1 min-w-0">
                    <p className="font-medium truncate">{item.name}</p>
                    <p className="text-gray-500">Qty: {item.quantity}</p>
                  </div>
                  <p className="font-semibold shrink-0">
                    {formatPrice(item.price * item.quantity)}
                  </p>
                </div>
              ))}
            </div>
            <div className="border-t mt-4 pt-4 space-y-2 text-sm">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span>{shipping === 0 ? 'FREE' : formatPrice(shipping)}</span>
              </div>
              <div className="flex justify-between font-bold text-lg pt-2">
                <span>Total</span>
                <span className="text-orange-600">{formatPrice(total)}</span>
              </div>
            </div>
            <Link to="/cart" className="block text-center text-sm text-orange-600 mt-4 hover:underline">
              ← Back to cart
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
