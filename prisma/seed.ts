import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  // Create a sample session to verify the database works
  const session = await prisma.session.create({
    data: {
      title: "Getting started with LookedIn",
      messages: {
        create: [
          {
            role: "user",
            content: "I want to build something meaningful but I'm not sure where to start.",
          },
          {
            role: "assistant",
            content:
              "That desire to create something meaningful — what does 'meaningful' look like to you?",
          },
        ],
      },
    },
  });

  console.log(`Seeded session: ${session.id}`);
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
