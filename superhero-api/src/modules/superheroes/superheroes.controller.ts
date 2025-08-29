import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
  UploadedFiles,
  UseInterceptors,
} from '@nestjs/common';
import { SuperheroesService } from './superheroes.service';
import { CreateSuperheroDto } from './dto/create-superhero.dto';
import { UpdateSuperheroDto } from './dto/update-superhero.dto';
import { PaginationQuery } from './dto/pagination.dto';
import { FilesInterceptor } from '@nestjs/platform-express';
import { imageMulterOptions } from '@app/config/multer.config';
import {
  ApiBadRequestResponse,
  ApiBody,
  ApiConsumes,
  ApiCreatedResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiParam,
  ApiQuery,
  ApiTags,
  ApiUnsupportedMediaTypeResponse,
} from '@nestjs/swagger';
import { SuperheroDetailDto } from './dto/superhero-detail.dto';
import { PaginatedSuperheroesDto } from './dto/paginated-superheroes.dto';

@ApiTags('superheroes')
@Controller('superheroes')
export class SuperheroesController {
  constructor(private readonly service: SuperheroesService) {}

  @Post()
  @ApiOperation({ summary: 'Create superhero' })
  @ApiCreatedResponse({ type: SuperheroDetailDto })
  @ApiBadRequestResponse({ description: 'Validation error' })
  create(@Body() dto: CreateSuperheroDto) {
    return this.service.create(dto);
  }

  @Get()
  @ApiOperation({ summary: 'List superheroes with pagination' })
  @ApiQuery({ name: 'page', required: false, schema: { type: 'integer', default: 1, minimum: 1 } })
  @ApiQuery({ name: 'limit', required: false, schema: { type: 'integer', default: 5, maximum: 50 } })
  @ApiOkResponse({ type: PaginatedSuperheroesDto })
  @ApiBadRequestResponse({ description: 'Invalid query params' })
  findAll(@Query() q: PaginationQuery) {
    return this.service.findAll(q.page, q.limit);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get superhero by id' })
  @ApiParam({ name: 'id' })
  @ApiOkResponse({ type: SuperheroDetailDto })
  @ApiNotFoundResponse({ description: 'Superhero not found' })
  findOne(@Param('id') id: string) {
    return this.service.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update superhero' })
  @ApiParam({ name: 'id' })
  @ApiOkResponse({ type: SuperheroDetailDto })
  @ApiBadRequestResponse({ description: 'Validation error' })
  @ApiNotFoundResponse({ description: 'Superhero not found' })
  update(@Param('id') id: string, @Body() dto: UpdateSuperheroDto) {
    return this.service.update(id, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete superhero and its images' })
  @ApiParam({ name: 'id' })
  @ApiOkResponse({ schema: { example: { success: true } } })
  @ApiNotFoundResponse({ description: 'Superhero not found' })
  remove(@Param('id') id: string) {
    return this.service.remove(id);
  }

  @Post(':id/images')
  @ApiOperation({ summary: 'Upload images for superhero' })
  @ApiParam({ name: 'id' })
  @ApiConsumes('multipart/form-data')
  @ApiBody({ schema: { type: 'object', properties: { files: { type: 'array', items: { type: 'string', format: 'binary' } } } } })
  @UseInterceptors(FilesInterceptor('files', 10, imageMulterOptions))
  @ApiCreatedResponse({ type: SuperheroDetailDto })
  @ApiUnsupportedMediaTypeResponse({ description: 'Only image/* files are allowed' })
  @ApiNotFoundResponse({ description: 'Superhero not found' })
  addImages(@Param('id') id: string, @UploadedFiles() files: Array<Express.Multer.File>) {
    return this.service.addImages(id, files || []);
  }

  @Delete(':id/images/:imageId')
  @ApiOperation({ summary: 'Delete image by id for a superhero' })
  @ApiParam({ name: 'id' })
  @ApiParam({ name: 'imageId' })
  @ApiOkResponse({ type: SuperheroDetailDto })
  @ApiNotFoundResponse({ description: 'Image not found' })
  removeImage(@Param('id') id: string, @Param('imageId') imageId: string) {
    return this.service.removeImage(id, imageId);
  }
}
