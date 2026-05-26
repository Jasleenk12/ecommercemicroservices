require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const cartRoutes = require('./routes/cart');

const app = express();
const PORT = process.env.PORT || 3003;

app.use(cors());
app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'cart-service' });
});

app.use('/api/cart', cartRoutes);

async function start() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Cart service connected to MongoDB');

    app.listen(PORT, () => {
      console.log(`Cart service running on port ${PORT}`);
    });
  } catch (error) {
    console.error('Failed to start cart service:', error);
    process.exit(1);
  }
}

start();
