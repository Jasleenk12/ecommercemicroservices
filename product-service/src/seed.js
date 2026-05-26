const Product = require('./models/Product');
const seedProducts = require('./data/seedProducts');

async function seedDatabase() {
  const shouldRefresh =
    process.env.SEED_REFRESH === 'true' || (await Product.countDocuments()) < seedProducts.length;

  if (shouldRefresh) {
    await Product.deleteMany({});
    await Product.insertMany(seedProducts);
    console.log(`Seeded ${seedProducts.length} products across categories`);
  } else {
    const count = await Product.countDocuments();
    console.log(`Database has ${count} products, skipping seed (set SEED_REFRESH=true to reload)`);
  }
}

module.exports = seedDatabase;
