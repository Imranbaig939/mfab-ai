import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const product = await prisma.product.update({
    where: { slug: "me-app" },
    data: {
      // Tall dual/triple phone mockups need room so they aren't cropped
      imageMaxHeight: 720,
      heroMaxHeight: 1200,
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
