require('dotenv').config();
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const { createProxyMiddleware } = require('http-proxy-middleware');
const { authMiddleware } = require('./middleware/auth');

const app = express();
const PORT = process.env.PORT || 4000;

const AUTH_URL = process.env.AUTH_SERVICE_URL || 'http://localhost:3001';
const PRODUCT_URL = process.env.PRODUCT_SERVICE_URL || 'http://localhost:3002';
const CART_URL = process.env.CART_SERVICE_URL || 'http://localhost:3003';

app.use(
  cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:5173',
    credentials: true,
  })
);
app.use(morgan('dev'));

app.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'api-gateway' });
});

// Express strips mount paths; rewrite so backends receive full /api/... paths
function rewriteApiPath(basePath) {
  return (path) => {
    if (path === '/' || path === '') return basePath;
    return `${basePath}${path}`;
  };
}

function createServiceProxy(target, basePath) {
  return createProxyMiddleware({
    target,
    changeOrigin: true,
    pathRewrite: rewriteApiPath(basePath),
    on: {
      proxyReq: (proxyReq, req) => {
        if (req.headers['x-user-id']) {
          proxyReq.setHeader('x-user-id', req.headers['x-user-id']);
        }
      },
      error: (err, req, res) => {
        console.error('Proxy error:', err.message);
        if (!res.headersSent) {
          res.status(502).json({ message: 'Service temporarily unavailable' });
        }
      },
    },
  });
}

// Auth routes (public)
app.use('/api/auth', createServiceProxy(AUTH_URL, '/api/auth'));

// Product routes (GET public, write operations protected)
app.use(
  '/api/products',
  (req, res, next) => {
    if (['POST', 'PUT', 'PATCH', 'DELETE'].includes(req.method)) {
      return authMiddleware(req, res, next);
    }
    next();
  },
  createServiceProxy(PRODUCT_URL, '/api/products')
);

// Cart routes (protected)
app.use('/api/cart', authMiddleware, createServiceProxy(CART_URL, '/api/cart'));

app.listen(PORT, () => {
  console.log(`API Gateway running on port ${PORT}`);
  console.log(`  Auth:    ${AUTH_URL}`);
  console.log(`  Product: ${PRODUCT_URL}`);
  console.log(`  Cart:    ${CART_URL}`);
});
