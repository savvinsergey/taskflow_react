import 'reflect-metadata';

import { INestApplication, ValidationPipe } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import {
  describe,
  it,
  expect,
  beforeAll,
  beforeEach,
  afterAll,
} from '@jest/globals';
import { SessionAuthGuard } from '../src/auth/guards/session-auth.guard';
import { AppModule } from '../src/app/app.module';
import { PrismaService } from '../src/prisma/prisma.service';

describe('Projects API', () => {
  let app: INestApplication;
  let prisma: PrismaService;

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      imports: [AppModule],
    })
      // Здесь проверяем Projects API и PostgreSQL независимо от сессии.
      .overrideGuard(SessionAuthGuard)
      .useValue({ canActivate: () => true })
      .compile();

    app = moduleRef.createNestApplication();

    app.setGlobalPrefix('api');
    app.useGlobalPipes(
      new ValidationPipe({
        transform: true,
        whitelist: true,
        forbidNonWhitelisted: true,
      })
    );

    await app.init();

    prisma = app.get(PrismaService);
  });

  beforeEach(async () => {
    const databaseUrl = new URL(
      process.env.DATABASE_URL ?? ''
    );

    if (databaseUrl.pathname !== '/taskflow_test') {
      throw new Error('Очистка разрешена только для taskflow_test');
    }

    await prisma.project.deleteMany();
  });

  afterAll(async () => {
    if (app) {
      await app.close();
    }
  });

  it('создаёт проект и возвращает его в списке', async () => {
    const created = await request(app.getHttpServer())
      .post('/api/projects')
      .send({
        name: 'Integration project',
        description: 'Проверка настоящей БД',
      })
      .expect(201);

    expect(created.body).toMatchObject({
      name: 'Integration project',
      status: 'active',
      version: 1,
    });

    const response = await request(app.getHttpServer())
      .get('/api/projects')
      .expect(200);

    expect(response.body).toHaveLength(1);
    expect(response.body[0].id).toBe(created.body.id);
  });

  it('возвращает 409 для занятого названия без учёта регистра', async () => {
    await request(app.getHttpServer())
      .post('/api/projects')
      .send({
        name: 'Website redesign',
        description: 'Первый проект',
      })
      .expect(201);

    const response = await request(app.getHttpServer())
      .post('/api/projects')
      .send({
        name: 'WEBSITE REDESIGN',
        description: 'Дубликат',
      })
      .expect(409);

    expect(response.body).toMatchObject({
      message: 'Проект с таким названием уже существует',
      fieldErrors: {
        name: 'Проект с таким названием уже существует',
      },
    });

    const projects = await prisma.project.findMany();

    expect(projects).toHaveLength(1);
    expect(projects[0]).toMatchObject({
      name: 'Website redesign',
      description: 'Первый проект',
    });
  });

  it('при двух параллельных PATCH одной версии сохраняет ровно одно изменение', async () => {
    const project = await prisma.project.create({
      data: { name: 'Original', description: 'Initial description' },
    });
    const edits = [
      { name: 'First edit', description: 'First description' },
      { name: 'Second edit', description: 'Second description' },
    ];

    const responses = await Promise.all(
      edits.map((edit) =>
        request(app.getHttpServer())
          .patch(`/api/projects/${project.id}`)
          .send({ ...edit, version: project.version })
      )
    );

    expect(responses.map(({ status }) => status).sort()).toEqual([200, 409]);

    // Порядок завершения запросов не определяет победителя.
    const winner = responses.findIndex(({ status }) => status === 200);
    const expected = {
      id: project.id,
      ...edits[winner],
      version: project.version + 1,
    };
    expect(responses[winner].body).toMatchObject(expected);
    expect(responses[1 - winner].body).toMatchObject({
      code: 'PROJECT_VERSION_CONFLICT',
      currentProject: expected,
    });

    const saved = await prisma.project.findUniqueOrThrow({
      where: { id: project.id },
    });
    expect(saved).toMatchObject(expected);
  });

  it('откатывает массовое архивирование, если один из ID не существует', async () => {
    const project = await prisma.project.create({
      data: {
        name: 'Transaction test',
        description: 'Должен остаться активным',
      },
    });

    const missingId = '99999999-9999-4999-8999-999999999999';

    await request(app.getHttpServer())
      .post('/api/projects/bulk-archive')
      .send({
        ids: [project.id, missingId],
      })
      .expect(404);

    const savedProject = await prisma.project.findUniqueOrThrow({
      where: { id: project.id },
    });

    expect(savedProject.status).toBe('active');
    expect(savedProject.version).toBe(project.version);
    expect(savedProject.updatedAt).toEqual(project.updatedAt);
  });

  it('архивирует выбранные проекты, не изменяя остальные', async () => {
    const first = await prisma.project.create({
      data: { name: 'First project' },
    });

    const second = await prisma.project.create({
      data: { name: 'Second project' },
    });

    const untouched = await prisma.project.create({
      data: { name: 'Untouched project' },
    });

    await request(app.getHttpServer())
      .post('/api/projects/bulk-archive')
      .send({ ids: [first.id, second.id] })
      .expect(204);

    for (const original of [first, second]) {
      const saved = await prisma.project.findUniqueOrThrow({
        where: { id: original.id },
      });

      expect(saved.status).toBe('archived');
      expect(saved.version).toBe(original.version + 1);
    }

    const savedUntouched = await prisma.project.findUniqueOrThrow({
      where: { id: untouched.id },
    });

    expect(savedUntouched.status).toBe('active');
    expect(savedUntouched.version).toBe(untouched.version);
  });
});
