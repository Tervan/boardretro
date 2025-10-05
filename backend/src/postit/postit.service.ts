import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { PostitEntity } from './entities/postit.entity';
import { Repository } from 'typeorm';
import { CreatePostitDto } from './dto/create-postit.dto';

@Injectable()
export class PostitService {
  constructor(@InjectRepository(PostitEntity) private postitRepository: Repository<PostitEntity>) {}

  async create(createPostitDto: CreatePostitDto[]) {
    let result = new Array();
    for (let c of createPostitDto) {
      const postit = this.postitRepository.create(c);
      await this.postitRepository.save(postit);
      result.push(postit);
    }
    return result;
  }

  async findOne(id: number) {
    return await this.postitRepository.findOne({
      where: { id },
      relations: ['column'],
    });
  }

  async findOfColumn(id: number) {
    let output = await this.postitRepository.find({
      where: { column: id },
    });
    return output.sort((a, b) => a.id - b.id);
  }

  async remove(id: number) {
    await this.postitRepository.delete({ id });
  }

  async update(id: number, update: Partial<CreatePostitDto>) {
    await this.postitRepository.update({ id }, update);
    return this.postitRepository.findOne({ id });
  }
}
