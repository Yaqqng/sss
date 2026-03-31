import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const plans = [
    { code: 'm1', months: 1, priceRub: 119, sortOrder: 1 },
    { code: 'm3', months: 3, priceRub: 269, sortOrder: 2 },
    { code: 'm6', months: 6, priceRub: 599, sortOrder: 3 },
    { code: 'm12', months: 12, priceRub: 999, sortOrder: 4 },
  ];

  for (const plan of plans) {
    await prisma.plan.upsert({
      where: { code: plan.code },
      create: plan,
      update: {
        months: plan.months,
        priceRub: plan.priceRub,
        sortOrder: plan.sortOrder,
        isActive: true,
      },
    });
  }
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
