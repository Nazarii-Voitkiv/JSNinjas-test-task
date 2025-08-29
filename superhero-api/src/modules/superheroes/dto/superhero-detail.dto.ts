import { ApiProperty } from '@nestjs/swagger';
import { ImageDto } from './image.dto';

export class SuperheroDetailDto {
  @ApiProperty()
  id!: string;

  @ApiProperty()
  nickname!: string;

  @ApiProperty()
  realName!: string;

  @ApiProperty({ description: 'Origin description' })
  originDescription!: string;

  @ApiProperty({ type: [String], example: ['Martial arts', 'Detective skills'] })
  superpowers!: string[];

  @ApiProperty()
  catchPhrase!: string;

  @ApiProperty({ type: [ImageDto] })
  images!: ImageDto[];

  @ApiProperty()
  createdAt!: Date;

  @ApiProperty()
  updatedAt!: Date;
}

