import { Test } from '@nestjs/testing';
import { SuperheroesService } from '@app/modules/superheroes/superheroes.service';
import { PrismaService } from '@app/prisma/prisma.service';

describe('SuperheroesService (unit)', () => {
  let service: SuperheroesService;
  let prisma: any;

  beforeEach(async () => {
    const module = await Test.createTestingModule({
      providers: [
        SuperheroesService,
        {
          provide: PrismaService,
          useValue: {
            superhero: {
              create: jest.fn(),
              findMany: jest.fn(),
              count: jest.fn(),
              findUnique: jest.fn(),
              update: jest.fn(),
              delete: jest.fn(),
            },
            image: {
              createMany: jest.fn(),
              delete: jest.fn(),
              deleteMany: jest.fn(),
              findFirst: jest.fn(),
            },
            superpower: {
              deleteMany: jest.fn(),
              createMany: jest.fn(),
            },
            $transaction: jest.fn((promises) => Promise.all(promises as any)),
          },
        },
      ],
    }).compile();

    service = module.get(SuperheroesService);
    prisma = module.get(PrismaService) as any;
  });

  it('creates superhero', async () => {
    const dto = {
      nickname: 'Flash',
      realName: 'Barry Allen',
      originDescription: 'Lab accident',
      superpowers: ['Speed'],
      catchPhrase: 'Fastest man alive',
    };
    prisma.superhero.create.mockResolvedValue({ id: '1', ...dto, createdAt: new Date(), updatedAt: new Date(), images: [] } as any);
    const res = await service.create(dto as any);
    expect(res.nickname).toBe('Flash');
    expect(prisma.superhero.create).toHaveBeenCalled();
  });

  it('paginates list', async () => {
    prisma.superhero.findMany.mockResolvedValue([
      { id: '1', nickname: 'A', images: [{ url: '/uploads/a.jpg' }] },
      { id: '2', nickname: 'B', images: [] },
    ] as any);
    prisma.superhero.count.mockResolvedValue(7 as any);
    const res = await service.findAll(2, 2);
    expect(res.items).toHaveLength(2);
    expect(res.total).toBe(7);
    expect(res.totalPages).toBe(4);
  });

  it('add and remove image', async () => {
    prisma.superhero.findUnique.mockResolvedValueOnce({ id: '1' } as any);
    prisma.image.createMany.mockResolvedValue({ count: 1 } as any);
    prisma.superhero.findUnique.mockResolvedValueOnce({
      id: '1',
      images: [{ id: 'img1', url: '/uploads/x.jpg', filename: 'x.jpg' }],
    } as any);
    const updated = await service.addImages('1', [{ filename: 'x.jpg' } as any]);
    expect(updated.images[0].filename).toBe('x.jpg');

    prisma.image.findFirst.mockResolvedValue({ id: 'img1', filename: 'x.jpg', superheroId: '1' } as any);
    prisma.superhero.findUnique.mockResolvedValue({ id: '1', images: [] } as any);
    prisma.image.delete.mockResolvedValue({} as any);
    const afterRemove = await service.removeImage('1', 'img1');
    expect(afterRemove.images).toBeDefined();
  });
});
