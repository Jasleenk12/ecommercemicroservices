export function formatPrice(amount) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function discountPercent(price, originalPrice) {
  if (!originalPrice || originalPrice <= price) return 0;
  return Math.round(((originalPrice - price) / originalPrice) * 100);
}

export const CATEGORIES = [
  { name: 'All', icon: '🛍️', color: 'bg-slate-100 text-slate-700' },
  { name: 'Electronics', icon: '📱', color: 'bg-blue-100 text-blue-700' },
  { name: 'Fashion', icon: '👕', color: 'bg-pink-100 text-pink-700' },
  { name: 'Home & Kitchen', icon: '🏠', color: 'bg-amber-100 text-amber-700' },
  { name: 'Sports & Fitness', icon: '⚽', color: 'bg-green-100 text-green-700' },
  { name: 'Beauty', icon: '💄', color: 'bg-purple-100 text-purple-700' },
  { name: 'Books', icon: '📚', color: 'bg-orange-100 text-orange-700' },
  { name: 'Grocery', icon: '🛒', color: 'bg-emerald-100 text-emerald-700' },
];
