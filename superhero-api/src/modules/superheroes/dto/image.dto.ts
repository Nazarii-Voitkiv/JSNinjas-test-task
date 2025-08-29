import { ApiProperty } from '@nestjs/swagger';

export class ImageDto {
  @ApiProperty()
  id!: string;

  @ApiProperty({ example: '/uploads/abc.jpg' })
  url!: string;

  @ApiProperty({ example: 'abc.jpg' })
  filename!: string;
}

