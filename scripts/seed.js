const dbConnect = require('../src/lib/db');
const User = require('../src/models/User');
const Product = require('../src/models/Product');
const bcrypt = require('bcryptjs');

async function seed() {
  try {
    await dbConnect();
    console.log('Connected to database');

    // Clear existing data
    await User.deleteMany({});
    await Product.deleteMany({});
    console.log('Cleared existing data');

    // Create admin user
    const hashedPassword = await bcrypt.hash('admin123', 12);
    const adminUser = await User.create({
      email: 'admin@soulsport.com',
      name: 'Admin User',
      passwordHash: hashedPassword,
      roleId: '507f1f77bcf86cd799439011', // Mock role ID
      stores: ['507f1f77bcf86cd799439012'], // Mock store ID
      isActive: true,
    });
    console.log('Created admin user:', adminUser.email);

    // Create cashier user
    const cashierUser = await User.create({
      email: 'cashier@soulsport.com',
      name: 'Cashier User',
      passwordHash: hashedPassword,
      roleId: '507f1f77bcf86cd799439013', // Mock role ID
      stores: ['507f1f77bcf86cd799439012'], // Mock store ID
      isActive: true,
    });
    console.log('Created cashier user:', cashierUser.email);

    // Create sample products
    const products = [
      {
        name: 'Nike Air Max 270',
        sku: 'NIKE-AM270-001',
        barcode: '1234567890123',
        brand: 'Nike',
        price: 18500,
        cost: 12000,
        trackStock: true,
        unit: 'pcs',
        status: 'active',
      },
      {
        name: 'Adidas Ultraboost 22',
        sku: 'ADIDAS-UB22-001',
        barcode: '1234567890124',
        brand: 'Adidas',
        price: 22000,
        cost: 15000,
        trackStock: true,
        unit: 'pcs',
        status: 'active',
      },
      {
        name: 'Under Armour Sports T-Shirt',
        sku: 'UA-TSH-001',
        barcode: '1234567890125',
        brand: 'Under Armour',
        price: 4500,
        cost: 2500,
        trackStock: true,
        unit: 'pcs',
        status: 'active',
      },
      {
        name: 'Puma Training Shorts',
        sku: 'PUMA-SH-001',
        barcode: '1234567890126',
        brand: 'Puma',
        price: 3200,
        cost: 1800,
        trackStock: true,
        unit: 'pcs',
        status: 'active',
      },
      {
        name: 'Nike Dri-FIT Tank Top',
        sku: 'NIKE-TANK-001',
        barcode: '1234567890127',
        brand: 'Nike',
        price: 3800,
        cost: 2200,
        trackStock: true,
        unit: 'pcs',
        status: 'active',
      },
      {
        name: 'Adidas 3-Stripes Track Pants',
        sku: 'ADIDAS-TP-001',
        barcode: '1234567890128',
        brand: 'Adidas',
        price: 6500,
        cost: 4000,
        trackStock: true,
        unit: 'pcs',
        status: 'active',
      },
      {
        name: 'Wilson Tennis Racket',
        sku: 'WILSON-TR-001',
        barcode: '1234567890129',
        brand: 'Wilson',
        price: 12500,
        cost: 8000,
        trackStock: true,
        unit: 'pcs',
        status: 'active',
      },
      {
        name: 'Spalding Basketball',
        sku: 'SPALDING-BB-001',
        barcode: '1234567890130',
        brand: 'Spalding',
        price: 4800,
        cost: 3000,
        trackStock: true,
        unit: 'pcs',
        status: 'active',
      },
      {
        name: 'Yonex Badminton Shuttlecock (12 pack)',
        sku: 'YONEX-SC-001',
        barcode: '1234567890131',
        brand: 'Yonex',
        price: 2200,
        cost: 1400,
        trackStock: true,
        unit: 'pack',
        status: 'active',
      },
      {
        name: 'Nike Water Bottle 750ml',
        sku: 'NIKE-WB-001',
        barcode: '1234567890132',
        brand: 'Nike',
        price: 1800,
        cost: 1000,
        trackStock: true,
        unit: 'pcs',
        status: 'active',
      },
      {
        name: 'Adidas Gym Bag',
        sku: 'ADIDAS-GB-001',
        barcode: '1234567890133',
        brand: 'Adidas',
        price: 8500,
        cost: 5500,
        trackStock: true,
        unit: 'pcs',
        status: 'active',
      },
      {
        name: 'Under Armour Cap',
        sku: 'UA-CAP-001',
        barcode: '1234567890134',
        brand: 'Under Armour',
        price: 2800,
        cost: 1600,
        trackStock: true,
        unit: 'pcs',
        status: 'active',
      },
    ];

    const createdProducts = await Product.insertMany(products);
    console.log(`Created ${createdProducts.length} products`);

    console.log('\n=== SEED COMPLETED ===');
    console.log('Admin Login: admin@soulsport.com / admin123');
    console.log('Cashier Login: cashier@soulsport.com / admin123');
    console.log(`Products created: ${createdProducts.length}`);
    
    process.exit(0);
  } catch (error) {
    console.error('Seed error:', error);
    process.exit(1);
  }
}

seed();
