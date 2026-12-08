import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();
const brochurePath =
  "/assets/brochures/ME_PSDP_Dashboard_Brochure_ver_1.0.pdf";

async function main() {
  const product = await prisma.product.update({
    where: { slug: "dashboard" },
    data: { brochurePath },
  });
  console.log(`Updated ${product.title}: ${product.brochurePath}`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
