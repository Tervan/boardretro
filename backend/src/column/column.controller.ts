import { ColumnDto } from './dto/column.dto';
import { Controller, Get, Post, Patch, Delete, Body, Param } from '@nestjs/common';
import { ColumnService } from './column.service';
import {
  ApiBody,
  ApiCreatedResponse,
  ApiInternalServerErrorResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
} from '@nestjs/swagger';

@Controller('column')
export class ColumnController {
  constructor(private readonly columnService: ColumnService) {}

  @Post()
  @ApiCreatedResponse({ description: 'Created new column(s) on board' })
  @ApiInternalServerErrorResponse({ description: 'data has to be an array, columnName cannot be null' })
  @ApiBody({ type: [ColumnDto] })
  create(@Body() createColumnDto: ColumnDto[]) {
    return this.columnService.create(createColumnDto);
  }

  @Get('ofBoard/:id')
  @ApiOkResponse({ description: 'All Columns of board with the provided id' })
  @ApiInternalServerErrorResponse({ description: 'Id has not been provided or is NaN' })
  findOfBoard(@Param('id') id: string) {
    return this.columnService.findOfBoard(+id);
  }

  @Get(':id')
  @ApiOkResponse({ description: 'One specific column' })
  @ApiNotFoundResponse({ description: 'Id has not been provided' })
  @ApiInternalServerErrorResponse({ description: 'Id is NaN' })
  findOne(@Param('id') id: string) {
    return this.columnService.findOne(+id);
  }

  @Patch(':id')
  @ApiOkResponse({ description: 'Name of column got updated' })
  @ApiNotFoundResponse({ description: 'Id has not been provided' })
  @ApiInternalServerErrorResponse({ description: 'Id is NaN and/or new value for "columnName" is missing' })
  @ApiBody({ type: ColumnDto })
  update(@Param('id') id: string, @Body() update: Partial<ColumnDto>) {
    return this.columnService.update(+id, update);
  }

  @Delete(':id')
  @ApiOkResponse({ description: 'Column with the given ID deleted' })
  @ApiNotFoundResponse({ description: 'Id has not been provided' })
  @ApiInternalServerErrorResponse({ description: 'Id is NaN' })
  remove(@Param('id') id: string) {
    return this.columnService.remove(+id);
  }
}
