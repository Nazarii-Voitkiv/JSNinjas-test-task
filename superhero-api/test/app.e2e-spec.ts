import { Test } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import { AppModule } from '@app/app.module';
import * as request from 'supertest';
import { PrismaService } from '@app/prisma/prisma.service';
import { HttpExceptionFilter } from '@app/shared/http-exception.filter';
import * as express from 'express';
import { join } from 'path';
import { existsSync, mkdirSync } from 'fs';

describe('Superhero API (e2e)', () => {
  let app: INestApplication;
  let prisma: PrismaService;

  beforeAll(async () => {
    const moduleFixture = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.setGlobalPrefix('api');
    app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true, forbidNonWhitelisted: true }));
    app.useGlobalFilters(new HttpExceptionFilter());

    const uploadsPath = join(__dirname, '..', 'uploads');
    if (!existsSync(uploadsPath)) mkdirSync(uploadsPath, { recursive: true });
    app.use('/uploads', express.static(uploadsPath));

    await app.init();

    prisma = app.get(PrismaService);
    await prisma.image.deleteMany();
    await prisma.superhero.deleteMany();
  });

  afterAll(async () => {
    await app.close();
  });

  let heroId: string;
  let imageId: string;

  it('POST -> GET list -> GET by id -> PATCH -> POST images -> DELETE image -> DELETE hero', async () => {
    const http = (app as any).getHttpAdapter().getInstance();
    const createRes = await request(http)
      .post('/api/superheroes')
      .send({
        nickname: 'Iron Man',
        realName: 'Tony Stark',
        originDescription: 'Genius, billionaire, playboy, philanthropist.',
        superpowers: ['Powered armor suit', 'Genius-level intellect'],
        catchPhrase: 'I am Iron Man.',
      })
      .expect(201);
    heroId = createRes.body.id;

    const listRes = await request(http).get('/api/superheroes?page=1&limit=5').expect(200);
    expect(listRes.body.items.length).toBeGreaterThanOrEqual(1);

    const getRes = await request(http).get(`/api/superheroes/${heroId}`).expect(200);
    expect(getRes.body.nickname).toBe('Iron Man');

    await request(http)
      .patch(`/api/superheroes/${heroId}`)
      .send({ catchPhrase: 'Proof that Tony Stark has a heart.' })
      .expect(200);

    const uploadRes = await request(http)
      .post(`/api/superheroes/${heroId}/images`)
      .attach('files', Buffer.from('fakeimg'), 'test.jpg')
      .expect(201);
    imageId = uploadRes.body.images[0].id;

    await request(http)
      .delete(`/api/superheroes/${heroId}/images/${imageId}`)
      .expect(200);

    await request(http).delete(`/api/superheroes/${heroId}`).expect(200);
  });
});
