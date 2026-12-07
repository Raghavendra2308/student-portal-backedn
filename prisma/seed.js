const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const prisma = new PrismaClient();

async function main() {
  const adminPassword = process.env.ADMIN_PASSWORD || 'Admin@123';
  const hashedPassword = await bcrypt.hash(adminPassword, 10);

  const admin = await prisma.user.upsert({
    where: { username: process.env.ADMIN_USERNAME || 'admin' },
    update: {},
    create: {
      firstName: process.env.ADMIN_FIRST_NAME || 'Raghavendra',
      lastName: process.env.ADMIN_LAST_NAME || 'G',
      email: process.env.ADMIN_EMAIL || 'raghu@gmail.com',
      username: process.env.ADMIN_USERNAME || 'admin',
      password: hashedPassword,
      role: 'ADMIN',
    },
  });

  console.log('✅ Pre-configured Admin Ready:', admin.username);
}

main()
  .catch((e) => {
    console.error('❌ Seed Error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
