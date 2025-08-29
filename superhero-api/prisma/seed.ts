import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  await prisma.image.deleteMany();
  await prisma.superhero.deleteMany();

  const heroes = [
    {
      nickname: 'Batman',
      realName: 'Bruce Wayne',
      originDescription: 'A wealthy American playboy, philanthropist, and owner of Wayne Enterprises.',
      superpowers: ['Martial arts', 'Detective skills', 'High-tech gadgets'],
      catchPhrase: "I'm Batman!",
    },
    {
      nickname: 'Superman',
      realName: 'Clark Kent',
      originDescription: 'Last son of Krypton, raised in Smallville.',
      superpowers: ['Super strength', 'Flight', 'Heat vision'],
      catchPhrase: 'Up, up and away!',
    },
    {
      nickname: 'Wonder Woman',
      realName: 'Diana Prince',
      originDescription: 'Amazonian warrior princess from Themyscira.',
      superpowers: ['Super strength', 'Lasso of Truth', 'Combat skill'],
      catchPhrase: 'In the name of all that is good.',
    },
  ];

  for (const h of heroes) {
    await prisma.superhero.create({
      data: {
        nickname: h.nickname,
        realName: h.realName,
        originDescription: h.originDescription,
        catchPhrase: h.catchPhrase,
        superpowers: { create: h.superpowers.map((name) => ({ name })) },
      },
    });
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
