import { BoardEntity } from './entities/board.entity';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BoardDto } from './dto/board.dto';
import md5 = require('md5');

@Injectable()
export class BoardService {
  constructor(@InjectRepository(BoardEntity) private boardRepository: Repository<BoardEntity>) {}

  private toResponseObject(board: BoardEntity) {
    return { ...board, user: board.user.toResponseObject() };
  }

  async create(toSave: BoardDto) {
    const board = this.boardRepository.create(toSave);
    board.boardHashId = md5(board.boardName + board.user + board.created);
    await this.boardRepository.save(board);
    return board;
  }

  async findAll() {
    const boards = await this.boardRepository.find({ relations: ['user'] });
    return boards.map(board => this.toResponseObject(board));
  }

  async findOfUser(id: number) {
    return await this.boardRepository.find({
      where: { user: id },
    });
  }

  async findOne(id: number) {
    return await this.boardRepository.findOne({
      where: { id },
    });
  }

  async findOneByHash(boardHashId: string) {
    return await this.boardRepository.findOne({
      where: { boardHashId },
    });
  }

  async remove(id: number) {
    await this.boardRepository.delete({ id });
    //fehlt noch Columns und Post-it
  }

  /* async getMinute(id: number) {
    let x = '';
    await this.boardRepository.findOne(id).then(res => {
      if (res != null) {
        x = res?.minute;
      }
    });
    return x;
  }

  async getSecond(id: number) {
    let x = '';
    await this.boardRepository.findOne(id).then(res => {
      if (res != null) {
        x = res.second;
      }
    });
    return x;
  } */

  async updateMinSec(id: number, min: string, sec: string) {
    let b = await this.boardRepository.findOne({
      where: { id },
    });
    if (b != null) {
      b.minute = min;
      b.second = sec;

      this.boardRepository.save(b);
      return { time: min + ':' + sec };
    }
  }

  async updateIsTimerRunning(id: number, bol: boolean) {
    let b = await this.boardRepository.findOne({
      where: { id },
    });
    if (b != null) {
      b.isTimerRunning = bol;

      this.boardRepository.save(b);
    }
  }

  //Deletes every Board older than 90 Days
  async removeOldBoards() {
    let b = new Array();
    this.boardRepository.find().then(res => {
      b = res;
      if (b.length > 0) {
        let i = 0;
        let d = new Date();
        while (i < b.length) {
          if (d.getTime() - b[i].created.getTime() >= 7776000000) {
            //7776000000 = 90 Days in Miliseconds
            this.boardRepository.delete(b[i].id);
            i++;
          } else {
            return;
          }
        }
      } else {
        return;
      }
    });
  }
  /* Partial<>
  update(id: number, updateBoardDto: BoardDto) {
    return `This action updates a #${id} board`;
  }
 */
}
