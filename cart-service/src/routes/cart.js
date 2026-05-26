const express = require('express');
const Cart = require('../models/Cart');
const Order = require('../models/Order');

const router = express.Router();

function getUserId(req) {
  return req.headers['x-user-id'];
}

function calcTotal(items) {
  return items.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

function generateOrderNumber() {
  return `ORD-${Date.now().toString(36).toUpperCase()}`;
}

router.get('/', async (req, res) => {
  try {
    const userId = getUserId(req);
    if (!userId) {
      return res.status(401).json({ message: 'User ID required' });
    }

    let cart = await Cart.findOne({ userId });
    if (!cart) {
      cart = await Cart.create({ userId, items: [] });
    }

    const total = calcTotal(cart.items);
    res.json({ ...cart.toObject(), total, itemCount: cart.items.reduce((n, i) => n + i.quantity, 0) });
  } catch (error) {
    console.error('Get cart error:', error);
    res.status(500).json({ message: 'Failed to fetch cart' });
  }
});

router.post('/add', async (req, res) => {
  try {
    const userId = getUserId(req);
    if (!userId) {
      return res.status(401).json({ message: 'User ID required' });
    }

    const { productId, name, price, image, quantity = 1 } = req.body;

    if (!productId || !name || price === undefined) {
      return res.status(400).json({ message: 'productId, name, and price are required' });
    }

    let cart = await Cart.findOne({ userId });
    if (!cart) {
      cart = new Cart({ userId, items: [] });
    }

    const existingIndex = cart.items.findIndex((item) => item.productId === productId);

    if (existingIndex >= 0) {
      cart.items[existingIndex].quantity += quantity;
    } else {
      cart.items.push({ productId, name, price, image, quantity });
    }

    await cart.save();

    const total = calcTotal(cart.items);
    res.json({
      message: 'Item added to cart',
      cart: {
        ...cart.toObject(),
        total,
        itemCount: cart.items.reduce((n, i) => n + i.quantity, 0),
      },
    });
  } catch (error) {
    console.error('Add to cart error:', error);
    res.status(500).json({ message: 'Failed to add item to cart' });
  }
});

router.patch('/update', async (req, res) => {
  try {
    const userId = getUserId(req);
    if (!userId) {
      return res.status(401).json({ message: 'User ID required' });
    }

    const { productId, quantity } = req.body;
    if (!productId || quantity === undefined) {
      return res.status(400).json({ message: 'productId and quantity are required' });
    }

    const cart = await Cart.findOne({ userId });
    if (!cart) {
      return res.status(404).json({ message: 'Cart not found' });
    }

    const item = cart.items.find((i) => i.productId === productId);
    if (!item) {
      return res.status(404).json({ message: 'Item not in cart' });
    }

    if (quantity <= 0) {
      cart.items = cart.items.filter((i) => i.productId !== productId);
    } else {
      item.quantity = quantity;
    }

    await cart.save();
    const total = calcTotal(cart.items);
    res.json({ message: 'Cart updated', cart: { ...cart.toObject(), total } });
  } catch (error) {
    console.error('Update cart error:', error);
    res.status(500).json({ message: 'Failed to update cart' });
  }
});

router.delete('/remove/:productId', async (req, res) => {
  try {
    const userId = getUserId(req);
    if (!userId) {
      return res.status(401).json({ message: 'User ID required' });
    }

    const cart = await Cart.findOne({ userId });
    if (!cart) {
      return res.status(404).json({ message: 'Cart not found' });
    }

    cart.items = cart.items.filter((item) => item.productId !== req.params.productId);
    await cart.save();

    const total = calcTotal(cart.items);
    res.json({ message: 'Item removed from cart', cart: { ...cart.toObject(), total } });
  } catch (error) {
    console.error('Remove from cart error:', error);
    res.status(500).json({ message: 'Failed to remove item from cart' });
  }
});

router.delete('/clear', async (req, res) => {
  try {
    const userId = getUserId(req);
    if (!userId) {
      return res.status(401).json({ message: 'User ID required' });
    }

    const cart = await Cart.findOneAndUpdate(
      { userId },
      { items: [] },
      { new: true, upsert: true }
    );

    res.json({ message: 'Cart cleared', cart });
  } catch (error) {
    console.error('Clear cart error:', error);
    res.status(500).json({ message: 'Failed to clear cart' });
  }
});

router.post('/checkout', async (req, res) => {
  try {
    const userId = getUserId(req);
    if (!userId) {
      return res.status(401).json({ message: 'User ID required' });
    }

    const { fullName, phone, addressLine, city, pincode, paymentMethod = 'cod' } = req.body;

    if (!fullName || !phone || !addressLine || !city || !pincode) {
      return res.status(400).json({ message: 'Complete shipping address is required' });
    }

    const cart = await Cart.findOne({ userId });
    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ message: 'Your cart is empty' });
    }

    const subtotal = calcTotal(cart.items);
    const shipping = subtotal >= 499 ? 0 : 49;
    const total = subtotal + shipping;

    const order = await Order.create({
      userId,
      orderNumber: generateOrderNumber(),
      items: cart.items.map((i) => ({ ...i.toObject ? i.toObject() : i })),
      subtotal,
      shipping,
      total,
      shippingAddress: { fullName, phone, addressLine, city, pincode },
      paymentMethod,
      status: 'confirmed',
    });

    cart.items = [];
    await cart.save();

    res.status(201).json({
      message: 'Order placed successfully!',
      order,
    });
  } catch (error) {
    console.error('Checkout error:', error);
    res.status(500).json({ message: 'Checkout failed. Please try again.' });
  }
});

router.get('/orders', async (req, res) => {
  try {
    const userId = getUserId(req);
    if (!userId) {
      return res.status(401).json({ message: 'User ID required' });
    }

    const orders = await Order.find({ userId }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    console.error('Get orders error:', error);
    res.status(500).json({ message: 'Failed to fetch orders' });
  }
});

router.get('/orders/:orderNumber', async (req, res) => {
  try {
    const userId = getUserId(req);
    if (!userId) {
      return res.status(401).json({ message: 'User ID required' });
    }

    const order = await Order.findOne({
      userId,
      orderNumber: req.params.orderNumber,
    });

    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    res.json(order);
  } catch (error) {
    console.error('Get order error:', error);
    res.status(500).json({ message: 'Failed to fetch order' });
  }
});

module.exports = router;
