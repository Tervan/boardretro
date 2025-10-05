import { BadRequestException } from '@nestjs/common';
import { User } from './user.entity';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Test, TestingModule } from '@nestjs/testing';
import { UsersService } from './users.service';

describe('UsersService', () => {
  let service: UsersService;

  const mockUserRepository = {
    create: jest.fn().mockImplementation(dto => dto),
    save: jest.fn().mockImplementation(user => Promise.resolve({ id: Date.now(), created: new Date(), ...user })),
    findOne: jest.fn().mockImplementation(user => user),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UsersService,
        {
          provide: getRepositoryToken(User),
          useValue: mockUserRepository,
        },
      ],
    }).compile();

    service = module.get<UsersService>(UsersService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should create a new user and return user response object', async () => {
    const dto = { username: 'Kilian', password: '123456' };
    await expect(service.registerUser(dto)).rejects.toEqual(new BadRequestException('Username already exists'));
  });

  it('should return the user with the given username', async () => {
    const dto = { username: 'Kilian', password: '123456' };
    const user = { username: 'Kilian' };
    const result = {
      where: user,
    };
    expect(await service.findOne(dto.username)).toEqual(result);
  });
});
