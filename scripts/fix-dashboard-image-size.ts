import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const product = await prisma.product.update({
    where: { slug: "dashboard" },
    data: {
      heroMaxHeight: 1200,
      imageMaxHeight: 560,
    },
  });
  console.log(
    `Updated ${product.slug}: hero=${product.heroMaxHeight} card=${product.imageMaxHeight}`,
  );
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
