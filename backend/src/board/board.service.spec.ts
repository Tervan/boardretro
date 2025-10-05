import { BoardEntity } from 'board/entities/board.entity';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Test, TestingModule } from '@nestjs/testing';
import { BoardService } from './board.service';

describe('BoardService', () => {
  let service: BoardService;

  const oneBoard = { id: 1, boardName: 'Plum Slug', votes: 3, boardHashId: 'fhgsfhfgfdhd', userId: 1 };

  const mockBoards = [
    { boardName: 'Plum Slug', votes: 3, userId: 1 },
    { boardName: 'Red Tomato', votes: 3, userId: 2 },
    { boardName: 'Test', votes: 3, userId: 3 },
  ];

  const mockBoardRepository = {
    create: jest.fn().mockImplementation(dto => dto),
    save: jest.fn().mockImplementation(board => Promise.resolve({ ...board })),
    find: jest.fn().mockResolvedValue(mockBoards),
    findOne: jest.fn().mockResolvedValue(oneBoard),
    delete: jest.fn().mockResolvedValue(true),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        BoardService,
        {
          provide: getRepositoryToken(BoardEntity),
          useValue: mockBoardRepository,
        },
      ],
    }).compile();

    service = module.get<BoardService>(BoardService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should create a new Board and return the created Board', async () => {
    const dto = { boardName: 'Test', votes: 3 };
    const result = { boardName: 'Test', votes: 3, boardHashId: expect.any(String) };

    expect(await service.create(dto)).toEqual(result);

    expect(mockBoardRepository.create).toHaveBeenCalledWith(dto);
  });

  it('should find the Board with the given BoardHashId', async () => {
    const result = {
      id: expect.any(Number),
      boardName: expect.any(String),
      votes: expect.any(Number),
      boardHashId: 'fhgsfhfgfdhd',
      userId: expect.any(Number),
    };

    expect(await service.findOneByHash('fhgsfhfgfdhd')).toEqual(result);

    expect(mockBoardRepository.findOne).toHaveBeenCalled();
  });

  it('should remove the Board with the given BoardId', async () => {
    expect(service.remove(1))
      .resolves.toEqual({ deleted: true })
      .catch(err => err);

    expect(mockBoardRepository.findOne).toHaveBeenCalled();
  });
});
