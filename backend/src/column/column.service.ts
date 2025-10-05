import { ColumnDto } from './dto/column.dto';
import { ColumnEntity } from './entities/column.entity';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

@Injectable()
export class ColumnService {
  constructor(@InjectRepository(ColumnEntity) private columnRepository: Repository<ColumnEntity>) {}

  async create(data: ColumnDto[]) {
    let result = new Array();
    for (let c of data) {
      const column = this.columnRepository.create(c);
      await this.columnRepository.save(column);
      result.push(column);
    }
    return result;
  }

  async findOfBoard(id: number) {
    let output = await this.columnRepository.find({
      where: { board: id },
    });
    return output.sort((a, b) => a.id - b.id);
  }

  async findOne(id: number) {
    return await this.columnRepository.findOne({
      where: { id },
      relations: ['board'],
    });
  }

  async update(id: number, update: Partial<ColumnDto>) {
    await this.columnRepository.update({ id }, update);
    return this.columnRepository.findOne({ id });
  }

  async remove(id: number) {
    await this.columnRepository.delete({ id });
  }
}
