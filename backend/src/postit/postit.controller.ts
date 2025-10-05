import { Controller, Get, Post, Body, Param, Delete, Patch } from '@nestjs/common';
import { PostitService } from './postit.service';
import { CreatePostitDto } from './dto/create-postit.dto';
import {
  ApiBody,
  ApiCreatedResponse,
  ApiInternalServerErrorResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
} from '@nestjs/swagger';

@Controller('postit')
export class PostitController {
  constructor(private readonly postitService: PostitService) {}

  @Post()
  @ApiCreatedResponse({ description: 'Creadted postit(s) on column' })
  @ApiInternalServerErrorResponse({ description: 'data has to be an array, postitText/postitVotes cannot be null' })
  @ApiBody({ type: [CreatePostitDto] })
  create(@Body() createPostitDto: CreatePostitDto[]) {
    return this.postitService.create(createPostitDto);
  }

  @Get(':id')
  @ApiOkResponse({ description: 'Postit of the given ID' })
  @ApiNotFoundResponse({ description: 'Id has not been provided' })
  @ApiInternalServerErrorResponse({ description: 'Id is NaN' })
  findOne(@Param('id') id: string) {
    return this.postitService.findOne(+id);
  }

  @Get('ofColumn/:id')
  @ApiOkResponse({ description: 'All postits of specified column' })
  @ApiNotFoundResponse({ description: 'Id has not been provided' })
  @ApiInternalServerErrorResponse({ description: 'Id has not been provided or is NaN' })
  findOfColumn(@Param('id') id: string) {
    return this.postitService.findOfColumn(+id);
  }

  @Delete(':id')
  @ApiCreatedResponse({ description: 'Postit with the given Id deleted' })
  @ApiNotFoundResponse({ description: 'Id has not been provided' })
  @ApiInternalServerErrorResponse({ description: 'Id is NaN' })
  deletePostit(@Param('id') id: string) {
    return this.postitService.remove(+id);
  }

  @Patch(':id')
  @ApiOkResponse({ description: 'content of postit updated' })
  @ApiBody({ type: CreatePostitDto })
  @ApiNotFoundResponse({ description: 'Id has not been provided' })
  @ApiInternalServerErrorResponse({ description: 'no value for "postitText" or Id is NaN' })
  update(@Param('id') id: string, @Body() update: Partial<CreatePostitDto>) {
    return this.postitService.update(+id, update);
  }

  @Patch('votes/:id')
  @ApiOkResponse({ description: 'Amount of votes on postit got updated' })
  @ApiBody({ type: CreatePostitDto })
  @ApiInternalServerErrorResponse({ description: 'no value for "postitVotes"; Id is missing or is NaN' })
  updateVotes(@Param('id') id: string, @Body() update: Partial<CreatePostitDto>) {
    return this.postitService.update(+id, update);
  }
}
