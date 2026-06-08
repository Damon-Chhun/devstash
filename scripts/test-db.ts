// Quick database connectivity + sanity check.
// Run with: npx tsx scripts/test-db.ts
import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../src/generated/prisma/client";

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

async function main() {
  if (!process.env.DATABASE_URL) {
    throw new Error("DATABASE_URL is not set — check your .env file.");
  }

  console.log("Connecting to database...");

  const [users, items, collections, itemTypes] = await Promise.all([
    prisma.user.count(),
    prisma.item.count(),
    prisma.collection.count(),
    prisma.itemType.count(),
  ]);

  console.log("Connected ✓\n");
  console.log("Row counts:");
  console.log(`  users:        ${users}`);
  console.log(`  items:        ${items}`);
  console.log(`  collections:  ${collections}`);
  console.log(`  item_types:   ${itemTypes}`);

  const systemTypes = await prisma.itemType.findMany({
    where: { isSystem: true },
    orderBy: { name: "asc" },
    select: { name: true, icon: true, color: true },
  });

  console.log(`\nSystem item types (${systemTypes.length}):`);
  for (const t of systemTypes) {
    console.log(`  ${t.name.padEnd(8)} ${t.icon.padEnd(10)} ${t.color}`);
  }
}

main()
  .then(() => console.log("\nDatabase test passed ✓"))
  .catch((e) => {
    console.error("\nDatabase test failed ✗");
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
