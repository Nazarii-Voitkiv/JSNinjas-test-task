import { ApiProperty } from '@nestjs/swagger';

export class SuperheroListItemDto {
  @ApiProperty()
  id!: string;

  @ApiProperty({ example: 'Batman' })
  nickname!: string;

  @ApiProperty({ nullable: true, example: '/uploads/abc.jpg' })
  previewImageUrl!: string | null;
}

