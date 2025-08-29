import { ApiProperty } from '@nestjs/swagger';
import { SuperheroListItemDto } from './superhero-list-item.dto';

export class PaginatedSuperheroesDto {
  @ApiProperty({ type: [SuperheroListItemDto] })
  items!: SuperheroListItemDto[];

  @ApiProperty({ example: 1 })
  page!: number;

  @ApiProperty({ example: 5 })
  limit!: number;

  @ApiProperty({ example: 20 })
  total!: number;

  @ApiProperty({ example: 4 })
  totalPages!: number;
}

