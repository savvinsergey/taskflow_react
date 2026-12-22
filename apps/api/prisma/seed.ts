import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';
import {
  PrismaClient,
  ProjectStatus,
} from '../src/generated/prisma/client';
import * as argon2 from 'argon2';

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error('DATABASE_URL не задан');
}

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString }),
});

const projects = [
  {
    id: '11111111-1111-4111-8111-111111111111',
    name: 'Website redesign',
    description: 'Обновление сайта компании',
    status: ProjectStatus.active,
    tasksCount: 12,
  },
  {
    id: '22222222-2222-4222-8222-222222222222',
    name: 'Mobile application',
    description: 'Разработка мобильного приложения',
    status: ProjectStatus.active,
    tasksCount: 8,
  },
  {
    id: '33333333-3333-4333-8333-333333333333',
    name: 'Legacy migration',
    description: 'Перенос старого приложения',
    status: ProjectStatus.archived,
    tasksCount: 24,
  },
];

async function seedProjects(): Promise<void> {
  await prisma.$transaction(
    projects.map((project) =>
      prisma.project.upsert({
        where: { id: project.id },
        update: {},
        create: project,
      })
    )
  );

  console.log('Демонстрационные проекты созданы');
}

async function seedUser(): Promise<void> {
  const userEmail = process.env.SEED_USER_EMAIL;
  const userName = process.env.SEED_USER_NAME;
  const userPassword = process.env.SEED_USER_PASSWORD;

  if (!userEmail || !userName || !userPassword) {
    console.warn('Тестовый пользователь ен создан. Отсутсвует некотрая информация');
    return;
  }

  const existingUser = await prisma.user.findUnique({
    where: { email: userEmail },
    select: { id: true },
  });

  if (existingUser) return;

  const hashedPassword = await argon2.hash(userPassword, {
    type: argon2.argon2id,
  })

  await prisma.user.upsert({
    where: {
      email: userEmail,
    },
    update: {},
    create: {
      email: userEmail,
      name: userName,
      passwordHash: hashedPassword
    },
  });

  console.log('Тестовый пользователь создан');
}

async function main(): Promise<void> {
  await seedProjects();
  await seedUser();
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
