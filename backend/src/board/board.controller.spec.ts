import { Test, TestingModule } from '@nestjs/testing';
import { BoardController } from './board.controller';
import { BoardService } from './board.service';

describe('BoardController', () => {
  let controller: BoardController;

  const mockBoardService = {
    findOfUser: jest.fn(id => {
      let boards = [
        { boardName: 'Plum Slug', votes: 3, userId: 1 },
        { boardName: 'Test', votes: 3, userId: 1 },
        { boardName: 'Red Tomato', votes: 3, userId: 2 },
      ];

      let result = new Array();
      for (let i = 0; i < boards.length; i++) {
        if (boards[i].userId == id) {
          result.push(boards[i]);
        }
      }
      return result;
    }),
    findOne: jest.fn(id => {
      let boards = [
        { boardId: 1, boardName: 'Plum Slug', votes: 3 },
        { boardId: 2, boardName: 'Test', votes: 3 },
      ];

      for (var val of boards) {
        if ((val.boardId = id)) {
          return val;
        }
      }
    }),
    findOneByHash: jest.fn(Id => {
      let boards = [
        { boardId: 1, boardName: 'Plum Slug', votes: 3, boardHashId: 'dfljkdfsalkj' },
        { boardId: 2, boardName: 'Test', votes: 3, boardHashId: 'dsfalkjdsfakdfsak' },
      ];
      for (var val of boards) {
        if ((val.boardHashId = Id)) {
          return val;
        }
      }
    }),
    remove: jest.fn().mockResolvedValue(true),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [BoardController],
      providers: [BoardService],
    })
      .overrideProvider(BoardService)
      .useValue(mockBoardService)
      .compile();

    controller = module.get<BoardController>(BoardController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should get all Boards of one User', async () => {
    const result = [
      { boardName: expect.any(String), votes: expect.any(Number), userId: 1 },
      { boardName: expect.any(String), votes: expect.any(Number), userId: 1 },
    ];

    expect(controller.findOfUser('1')).toEqual(result);

    expect(mockBoardService.findOfUser).toHaveBeenCalled();
  });

  it('should give a Board with the given Id', async () => {
    const result = { boardId: 1, boardName: 'Plum Slug', votes: 3 };

    expect(controller.findOne('1')).toEqual(result);

    expect(mockBoardService.findOne).toHaveBeenCalled();
  });

  it('should return a Board by HashID', async () => {
    const result = {
      boardId: expect.any(Number),
      boardName: expect.any(String),
      votes: expect.any(Number),
      boardHashId: 'dfljkdfsalkj',
    };

    expect(controller.findOneByHash('dfljkdfsalkj')).toEqual(result);

    expect(mockBoardService.findOneByHash).toHaveBeenCalled();
  });
});
