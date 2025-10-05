import { UserDTO, UserRO } from './user.dto';
import { Injectable, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './user.entity';

@Injectable()
export class UsersService {
  constructor(@InjectRepository(User) private userRepository: Repository<User>) {}

  async findOne(username: string): Promise<User | undefined> {
    return this.userRepository.findOne({ where: { username } });
  }

  async registerUser(data: UserDTO): Promise<UserRO> {
    const { username } = data;
    let actualUser = await this.userRepository.findOne({ where: { username } });

    if (actualUser) {
      throw new BadRequestException('Username already exists');
    }

    actualUser = await this.userRepository.create(data);
    await this.userRepository.save(actualUser);
    return actualUser.toResponseObject();
  }
}
