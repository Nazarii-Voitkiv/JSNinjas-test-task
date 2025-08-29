import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '@app/prisma/prisma.service';
import { CreateSuperheroDto } from './dto/create-superhero.dto';
import { UpdateSuperheroDto } from './dto/update-superhero.dto';
import { promises as fs } from 'fs';
import { join } from 'path';

@Injectable()
export class SuperheroesService {
  constructor(private readonly prisma: PrismaService) {}

  private mapHero(hero: any) {
    const superpowers = Array.isArray(hero.superpowers)
      ? hero.superpowers.map((sp: any) => sp.name)
      : undefined;
    const { images, ...rest } = hero;
    return {
      ...rest,
      superpowers,
      images: images?.map((i: any) => ({ id: i.id, url: i.url, filename: i.filename })) ?? [],
    };
  }

  async create(dto: CreateSuperheroDto) {
    const { superpowers, ...rest } = dto;
    const created = await this.prisma.superhero.create({
      data: {
        ...rest,
        superpowers: {
          create: superpowers.map((name) => ({ name })),
        },
      },
      include: { images: true, superpowers: true },
    });
    return this.mapHero(created);
  }

  async findAll(page: number, limit: number) {
    const skip = (page - 1) * limit;
    const [itemsRaw, total] = await this.prisma.$transaction([
      this.prisma.superhero.findMany({
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
        include: { images: { take: 1, orderBy: { id: 'asc' } } },
      }),
      this.prisma.superhero.count(),
    ]);

    const items = itemsRaw.map((h) => ({
      id: h.id,
      nickname: h.nickname,
      previewImageUrl: h.images[0]?.url ?? null,
    }));
    const totalPages = Math.max(1, Math.ceil(total / limit));
    return { items, page, limit, total, totalPages };
  }

  async findOne(id: string) {
    const hero = await this.prisma.superhero.findUnique({
      where: { id },
      include: {
        images: { orderBy: { id: 'asc' }, select: { id: true, url: true, filename: true } },
        superpowers: { orderBy: { name: 'asc' }, select: { id: true, name: true } },
      },
    });
    if (!hero) throw new NotFoundException('Superhero not found');
    return this.mapHero(hero);
  }

  async update(id: string, dto: UpdateSuperheroDto) {
    const { superpowers, ...rest } = dto;
    const hero = await this.prisma.superhero.findUnique({ where: { id } });
    if (!hero) throw new NotFoundException('Superhero not found');

    await this.prisma.superhero.update({ where: { id }, data: rest });

    if (superpowers) {
      await this.prisma.superpower.deleteMany({ where: { superheroId: id } });
      if (superpowers.length) {
        await this.prisma.superpower.createMany({ data: superpowers.map((name) => ({ name, superheroId: id })) });
      }
    }

    return this.findOne(id);
  }

  async remove(id: string) {
    const hero = await this.prisma.superhero.findUnique({
      where: { id },
      include: { images: true },
    });
    if (!hero) throw new NotFoundException('Superhero not found');

    // delete files
    await Promise.all(
      hero.images.map(async (img) => {
        const p = join(__dirname, '..', '..', '..', 'uploads', img.filename);
        try {
          await fs.unlink(p);
        } catch {}
      }),
    );

    await this.prisma.image.deleteMany({ where: { superheroId: id } });
    await this.prisma.superhero.delete({ where: { id } });

    return { success: true };
  }

  async addImages(id: string, files: Express.Multer.File[]) {
    const hero = await this.prisma.superhero.findUnique({ where: { id } });
    if (!hero) throw new NotFoundException('Superhero not found');

    const imagesData = files.map((f) => ({
      url: `/uploads/${f.filename}`,
      filename: f.filename,
      superheroId: id,
    }));
    await this.prisma.image.createMany({ data: imagesData });

    return this.findOne(id);
  }

  async removeImage(id: string, imageId: string) {
    const image = await this.prisma.image.findFirst({ where: { id: imageId, superheroId: id } });
    if (!image) throw new NotFoundException('Image not found');

    const p = join(__dirname, '..', '..', '..', 'uploads', image.filename);
    try {
      await fs.unlink(p);
    } catch {}

    await this.prisma.image.delete({ where: { id: imageId } });
    return this.findOne(id);
  }
}
