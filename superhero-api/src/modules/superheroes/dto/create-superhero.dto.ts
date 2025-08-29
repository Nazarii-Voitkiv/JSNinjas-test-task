import { ApiProperty } from '@nestjs/swagger';
import { IsArray, IsNotEmpty, IsString, MaxLength, ArrayNotEmpty, ArrayMaxSize } from 'class-validator';

export class CreateSuperheroDto {
  @ApiProperty({ example: 'Batman' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  nickname!: string;

  @ApiProperty({ example: 'Bruce Wayne' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(200)
  realName!: string;

  @ApiProperty({ example: 'Vigilante of Gotham City' })
  @IsString()
  @IsNotEmpty()
  originDescription!: string;

  @ApiProperty({ type: [String], example: ['Martial arts', 'Detective skills'] })
  @IsArray()
  @ArrayNotEmpty()
  @ArrayMaxSize(50)
  @IsString({ each: true })
  superpowers!: string[];

  @ApiProperty({ example: "I'm Batman!" })
  @IsString()
  @IsNotEmpty()
  catchPhrase!: string;
}

