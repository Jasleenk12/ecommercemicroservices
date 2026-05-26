const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000';

function getHeaders() {
  const headers = { 'Content-Type': 'application/json' };
  const token = localStorage.getItem('token');
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }
  return headers;
}

async function request(endpoint, options = {}) {
  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers: { ...getHeaders(), ...options.headers },
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || 'Request failed');
  }

  return data;
}

function buildQuery(params) {
  const q = new URLSearchParams();
  Object.entries(params).forEach(([k, v]) => {
    if (v !== undefined && v !== null && v !== '') q.append(k, v);
  });
  const s = q.toString();
  return s ? `?${s}` : '';
}

export const api = {
  register: (body) => request('/api/auth/register', { method: 'POST', body: JSON.stringify(body) }),
  login: (body) => request('/api/auth/login', { method: 'POST', body: JSON.stringify(body) }),

  getCategories: () => request('/api/products/categories'),
  getFeatured: () => request('/api/products/featured'),
  getProducts: (params = {}) => request(`/api/products${buildQuery(params)}`),
  getProduct: (id) => request(`/api/products/${id}`),

  getCart: () => request('/api/cart'),
  addToCart: (body) => request('/api/cart/add', { method: 'POST', body: JSON.stringify(body) }),
  updateCartItem: (body) => request('/api/cart/update', { method: 'PATCH', body: JSON.stringify(body) }),
  removeFromCart: (productId) => request(`/api/cart/remove/${productId}`, { method: 'DELETE' }),
  clearCart: () => request('/api/cart/clear', { method: 'DELETE' }),
  checkout: (body) => request('/api/cart/checkout', { method: 'POST', body: JSON.stringify(body) }),
  getOrders: () => request('/api/cart/orders'),
  getOrder: (orderNumber) => request(`/api/cart/orders/${orderNumber}`),
};
