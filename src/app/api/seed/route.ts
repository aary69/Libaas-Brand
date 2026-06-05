import { NextResponse } from 'next/server';
import { dbConnect } from '@/lib/dbConnect';
import Product from '@/models/Product';
import User from '@/models/User';
import Order from '@/models/Order';
import bcrypt from 'bcryptjs';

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
      { url: 'https://images.unsplash.com/photo-1610030469607-3dc1490214eb?auto=format&fit=crop&w=600&q=80', publicId: 'mock/5', type: 'front' },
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

export async function GET() {
  try {
    await dbConnect();

    // 1. Clear existing test data
    await Product.deleteMany({});
    await User.deleteMany({});
    await Order.deleteMany({});

    // 2. Create Admin User
    const adminPassword = await bcrypt.hash('admin123', 10);
    const admin = await User.create({
      name: 'Admin User',
      email: 'admin@libaas.com',
      password: adminPassword,
      role: 'admin',
    });

    // 3. Create Regular User
    const customerPassword = await bcrypt.hash('password123', 10);
    const customer = await User.create({
      name: 'Test Customer',
      email: 'customer@libaas.com',
      password: customerPassword,
      role: 'customer',
    });

    // 4. Create Products
    const products = await Product.insertMany(MOCK_PRODUCTS);

    return NextResponse.json({
      success: true,
      message: 'Database seeded successfully',
      data: {
        adminUser: { email: 'admin@libaas.com', password: 'admin123' },
        customerUser: { email: 'customer@libaas.com', password: 'password123' },
        productsCreated: products.length,
      },
    });
  } catch (err) {
    console.error('[SEED ERROR]', err);
    return NextResponse.json(
      { success: false, error: err instanceof Error ? err.message : 'Failed to seed' },
      { status: 500 }
    );
  }
}
