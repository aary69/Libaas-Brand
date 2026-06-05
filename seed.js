const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const fs = require('fs');
try {
  const envConfig = fs.readFileSync('.env.local', 'utf8');
  envConfig.split('\n').forEach((line) => {
    const match = line.match(/^([^=]+)=(.*)$/);
    if (match) process.env[match[1]] = match[2].trim();
  });
} catch (e) {
  console.log('No .env.local found');
}

// We need minimalist versions of the schemas to seed data if we don't use the full TS ones
const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  password: { type: String, required: true },
  role: { type: String, default: 'customer' },
});

const ProductSchema = new mongoose.Schema({
  title: String,
  sku: String,
  description: String,
  price: Number,
  compareAtPrice: Number,
  fabric: String,
  collection: String,
  tags: [String],
  isNewLaunch: Boolean,
  sizes: [{ name: String, stock: Number }],
  images: [{ url: String, publicId: String, type: { type: String } }],
});

const OrderSchema = new mongoose.Schema({
  user: mongoose.Schema.Types.ObjectId,
});

const User = mongoose.models.User || mongoose.model('User', UserSchema);
const Product = mongoose.models.Product || mongoose.model('Product', ProductSchema);
const Order = mongoose.models.Order || mongoose.model('Order', OrderSchema);

const MOCK_PRODUCTS = [
  {
    title: 'Ivory Organza Kurta',
    sku: 'LCC-001',
    description: 'A beautiful hand-embroidered ivory organza kurta perfect for summer wear.',
    price: 4800,
    compareAtPrice: 6000,
    fabric: 'Organza',
    collection: 'Summer Heritage',
    tags: ['kurta', 'organza', 'summer'],
    isNewLaunch: true,
    sizes: [
      { name: 'S', stock: 5 },
      { name: 'M', stock: 10 },
      { name: 'L', stock: 0 },
    ],
    images: [
      { url: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=600&q=80', publicId: 'mock/1', type: 'front' },
      { url: 'https://images.unsplash.com/photo-1583391733956-6c78276477e2?auto=format&fit=crop&w=600&q=80', publicId: 'mock/2', type: 'macro' },
    ],
  },
  {
    title: 'Rose Georgette Anarkali',
    sku: 'LCC-002',
    description: 'Elegant rose georgette anarkali suit set with intricate mukaish work.',
    price: 8900,
    compareAtPrice: null,
    fabric: 'Georgette',
    collection: 'Festive',
    tags: ['anarkali', 'georgette', 'festive'],
    isNewLaunch: false,
    sizes: [
      { name: 'S', stock: 2 },
      { name: 'M', stock: 5 },
      { name: 'L', stock: 3 },
    ],
    images: [
      { url: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=600&q=80', publicId: 'mock/3', type: 'front' },
      { url: 'https://images.unsplash.com/photo-1622122201714-3670ee5300d8?auto=format&fit=crop&w=600&q=80', publicId: 'mock/4', type: 'macro' },
    ],
  },
  {
    title: 'Champagne Chanderi Set',
    sku: 'LCC-003',
    description: 'A classic champagne colored chanderi suit set for everyday elegance.',
    price: 6500,
    compareAtPrice: 7500,
    fabric: 'Chanderi',
    collection: 'Everyday Classics',
    tags: ['suit', 'chanderi', 'everyday'],
    isNewLaunch: true,
    sizes: [
      { name: 'M', stock: 8 },
      { name: 'L', stock: 8 },
    ],
    images: [
      { url: 'https://images.unsplash.com/photo-1631947430066-48c30d57b943?auto=format&fit=crop&w=600&q=80', publicId: 'mock/5', type: 'front' },
    ],
  },
  {
    title: 'Pearl White Mulmul Suit',
    sku: 'LCC-004',
    description: 'Breathable and pure mulmul suit in pearl white.',
    price: 3200,
    compareAtPrice: 4000,
    fabric: 'Mulmul',
    collection: 'Summer Essentials',
    tags: ['suit', 'mulmul', 'white'],
    isNewLaunch: false,
    sizes: [
      { name: 'XS', stock: 4 },
      { name: 'S', stock: 10 },
      { name: 'M', stock: 15 },
    ],
    images: [
      { url: 'https://images.unsplash.com/photo-1550614000-4b96788db323?auto=format&fit=crop&w=600&q=80', publicId: 'mock/6', type: 'front' },
    ],
  },
];

async function seed() {
  try {
    const uri = process.env.MONGODB_URI;
    if (!uri) throw new Error('MONGODB_URI is not set in .env.local');

    console.log('Connecting to MongoDB...');
    await mongoose.connect(uri);
    console.log('Connected!');

    console.log('Clearing old data...');
    await Product.deleteMany({});
    await User.deleteMany({});
    await Order.deleteMany({});

    console.log('Creating Admin User...');
    const adminPassword = await bcrypt.hash('admin123', 10);
    await User.create({
      name: 'Admin User',
      email: 'admin@libaas.com',
      password: adminPassword,
      role: 'admin',
    });

    console.log('Creating Regular User...');
    const customerPassword = await bcrypt.hash('password123', 10);
    await User.create({
      name: 'Test Customer',
      email: 'customer@libaas.com',
      password: customerPassword,
      role: 'customer',
    });

    console.log('Inserting Products...');
    await Product.insertMany(MOCK_PRODUCTS);

    console.log('Database seeded successfully!');
    process.exit(0);
  } catch (err) {
    console.error('Seeding failed:', err);
    process.exit(1);
  }
}

seed();
