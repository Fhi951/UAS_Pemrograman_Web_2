const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting seed...');

  // Create categories
  const categories = await Promise.all([
    prisma.category.upsert({
      where: { name: 'Engine Performance' },
      update: {},
      create: { name: 'Engine Performance' },
    }),
    prisma.category.upsert({
      where: { name: 'Suspension' },
      update: {},
      create: { name: 'Suspension' },
    }),
    prisma.category.upsert({
      where: { name: 'Exhaust System' },
      update: {},
      create: { name: 'Exhaust System' },
    }),
    prisma.category.upsert({
      where: { name: 'Cooling System' },
      update: {},
      create: { name: 'Cooling System' },
    }),
  ]);

  console.log('✅ Categories created:', categories.map(c => c.name));

  // Create products
  const products = await Promise.all([
    prisma.product.upsert({
      where: { id: 1 },
      update: {},
      create: {
        name: 'Turbo Kit',
        categoryId: categories[0].id,
        price: 8500000,
        description:
          'High-performance turbo kit compatible with most 4-cylinder engines. Includes turbocharger, intercooler piping, wastegate, and all necessary hardware for installation. Boost your engine output significantly.',
        image: '/uploads/turbo_kit.jpg',
        stock: 15,
      },
    }),
    prisma.product.upsert({
      where: { id: 2 },
      update: {},
      create: {
        name: 'Intercooler',
        categoryId: categories[3].id,
        price: 3500000,
        description:
          'Front mount intercooler for turbocharged vehicles. Reduces intake air temperature for improved performance and engine longevity. Universal fit with custom piping available.',
        image: '/uploads/intercooler.jpg',
        stock: 22,
      },
    }),
    prisma.product.upsert({
      where: { id: 3 },
      update: {},
      create: {
        name: 'Coilover Suspension',
        categoryId: categories[1].id,
        price: 6500000,
        description:
          'Full coilover suspension kit with adjustable ride height and damping. Perfect for both street and track use. Constructed from high-grade aluminum and steel for durability and precision handling.',
        image: '/uploads/coilover.jpg',
        stock: 10,
      },
    }),
    prisma.product.upsert({
      where: { id: 4 },
      update: {},
      create: {
        name: 'Performance Muffler',
        categoryId: categories[2].id,
        price: 2800000,
        description:
          'Stainless steel performance muffler with aggressive exhaust note. Reduces back pressure and increases exhaust flow for better power output. Universal fit with 2.5 inch inlet.',
        image: '/uploads/muffler.jpg',
        stock: 30,
      },
    }),
    prisma.product.upsert({
      where: { id: 5 },
      update: {},
      create: {
        name: 'Cold Air Intake',
        categoryId: categories[0].id,
        price: 1800000,
        description:
          'High-flow cold air intake system for improved throttle response and horsepower gains. Features a washable and reusable air filter for long-term performance.',
        image: '/uploads/intercooler.jpg',
        stock: 25,
      },
    }),
    prisma.product.upsert({
      where: { id: 6 },
      update: {},
      create: {
        name: 'Lowering Springs',
        categoryId: categories[1].id,
        price: 2200000,
        description:
          'Sport lowering springs that reduce body roll and improve handling. Lowers vehicle 35-40mm for a sportier stance without sacrificing ride comfort.',
        image: '/uploads/coilover.jpg',
        stock: 18,
      },
    }),
  ]);

  console.log('✅ Products created:', products.map(p => p.name));

  // Create admin user
  const hashedPassword = await bcrypt.hash('admin123', 10);
  const admin = await prisma.user.upsert({
    where: { email: 'admin@autoparts.com' },
    update: {},
    create: {
      name: 'Admin AutoParts',
      email: 'admin@autoparts.com',
      password: hashedPassword,
      role: 'ADMIN',
    },
  });

  console.log('✅ Admin user created:', admin.email);

  // Create a regular user
  const userPassword = await bcrypt.hash('user123', 10);
  const user = await prisma.user.upsert({
    where: { email: 'user@autoparts.com' },
    update: {},
    create: {
      name: 'Regular User',
      email: 'user@autoparts.com',
      password: userPassword,
      role: 'USER',
    },
  });

  console.log('✅ Regular user created:', user.email);

  // Create sample messages
  await prisma.message.createMany({
    data: [
      {
        name: 'Budi Santoso',
        email: 'budi@example.com',
        subject: 'Konsultasi Turbo Kit',
        message: 'Halo, saya ingin bertanya tentang kompatibilitas turbo kit untuk Toyota Corolla 2005. Apakah bisa dipasang?',
      },
      {
        name: 'Siti Rahayu',
        email: 'siti@example.com',
        subject: 'Order Coilover',
        message: 'Saya tertarik dengan coilover suspension. Apakah ada garansi produk? Berapa lama estimasi pengiriman ke Surabaya?',
      },
    ],
    skipDuplicates: true,
  });

  console.log('✅ Sample messages created');
  console.log('\n🎉 Seed completed successfully!');
  console.log('\n📋 Default Accounts:');
  console.log('   Admin: admin@autoparts.com / admin123');
  console.log('   User:  user@autoparts.com / user123');
}

main()
  .catch(e => {
    console.error('❌ Seed error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
