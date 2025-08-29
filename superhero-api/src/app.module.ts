import { Module } from '@nestjs/common';
import { SuperheroesModule } from './modules/superheroes/superheroes.module';
import { PrismaModule } from './prisma/prisma.module';

@Module({
  imports: [PrismaModule, SuperheroesModule],
})
export class AppModule {}

