import { JwtAuthGuard } from './../auth/jwt-auth.guard';
import { Controller, Get, Post, Body, Param, Delete, Patch, UseGuards } from '@nestjs/common';
import { BoardService } from './board.service';
import { BoardDto } from './dto/board.dto';
import { Cron } from '@nestjs/schedule';
import {
  ApiBearerAuth,
  ApiBody,
  ApiCreatedResponse,
  ApiInternalServerErrorResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';

@Controller('board')
export class BoardController {
  constructor(private readonly boardService: BoardService) {}

  @Post()
  @ApiBearerAuth()
  @ApiCreatedResponse({ description: 'Board Creation' })
  @ApiBody({ type: BoardDto })
  create(@Body() board: BoardDto) {
    return this.boardService.create(board);
  }

  /*@Get()
  findAll() {
    return this.boardService.findAll();
  }
  */
  @UseGuards(JwtAuthGuard)
  @Get('ofUser/:id')
  @ApiBearerAuth()
  @ApiUnauthorizedResponse()
  @ApiOkResponse({ description: 'Gets all Boards of User' })
  findOfUser(@Param('id') id: string) {
    return this.boardService.findOfUser(+id);
  }

  @Get(':id')
  @ApiOkResponse({ description: 'Gets one Board by Id' })
  @ApiNotFoundResponse({ description: 'Id has not been provided' })
  @ApiInternalServerErrorResponse({ description: 'Id is NaN' })
  findOne(@Param('id') id: string) {
    return this.boardService.findOne(+id);
  }

  @Get('byHash/:boardHashId')
  @ApiOkResponse({ description: 'Gets one Board by HashId' })
  @ApiInternalServerErrorResponse({ description: 'Id has not been provided' })
  findOneByHash(@Param('boardHashId') boardHashId: string) {
    return this.boardService.findOneByHash(boardHashId);
  }

  @Delete(':id')
  @ApiBearerAuth()
  @ApiOkResponse({ description: 'Deleted Board' })
  @ApiNotFoundResponse({ description: 'Id has not been provided' })
  @ApiInternalServerErrorResponse({ description: 'Id is NaN' })
  deleteBoard(@Param('id') id: string) {
    return this.boardService.remove(+id);
  }

  /* @Get('minute/:id')
  @ApiOkResponse({ description: 'Gets Minutes of Timer' })
  getMin(@Param('id') id: string) {
    let x = '';
    this.boardService.getMinute(+id).then(res => {
      x = res;
    });
    return x;
  }

  @Get('second/:id')
  @ApiOkResponse({ description: 'Gets Seconds of Timer' })
  getSec(@Param('id') id: string) {
    let x = '';
    this.boardService.getSecond(+id).then(res => {
      x = res;
    });
    return x;
  } */

  @Patch('setIsTimerRunning/:id/:bool')
  @ApiOkResponse({ description: 'Timer is running' })
  @ApiNotFoundResponse({ description: 'Id or boolean was not provided' })
  @ApiInternalServerErrorResponse({ description: 'Id is NaN' })
  setTimerRunning(@Param('id') id: string, @Param('bool') bool: boolean) {
    return this.boardService.updateIsTimerRunning(+id, bool);
  }

  @Patch('setMinSec/:id/:min/:sec')
  @ApiBearerAuth()
  @ApiOkResponse({ description: 'Updates Minutes and Seconds of Timer in Board' })
  @ApiNotFoundResponse({ description: 'Id has not been provided' })
  @ApiInternalServerErrorResponse({ description: 'Id is NaN' })
  setMinSec(@Param('id') id: string, @Param('min') min: string, @Param('sec') sec: string) {
    return this.boardService.updateMinSec(+id, min, sec);
  }

  //This method will start every day at 06:00 in the morning
  @Cron('* * 6 * * *')
  handleCron() {
    return this.boardService.removeOldBoards();
  }
}
