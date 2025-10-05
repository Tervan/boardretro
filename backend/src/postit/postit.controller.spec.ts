import { Test, TestingModule } from '@nestjs/testing';
import { PostitController } from './postit.controller';
import { PostitService } from './postit.service';

describe('PostitController', () => {
  let controller: PostitController;

  const postIts = [
    { id: 1, postitText: 'Meetings too long', postitVotes: 5, columnId: 2 },
    { id: 2, postitText: 'Great Feedback', postitVotes: 5, columnId: 1 },
    { id: 3, postitText: 'Great Team vibes', postitVotes: 5, columnId: 1 },
    { id: 4, postitText: 'Excellent team spirit', postitVotes: 5, columnId: 1 },
  ];

  const mockPostitService = {
    create: jest.fn(dto => dto),
    findOne: jest.fn(id => {
      for (var val of postIts) {
        if ((val.id = id)) {
          return val;
        }
      }
    }),
    findOfColumn: jest.fn(id => {
      let result = new Array();
      for (let i = 0; i < postIts.length; i++) {
        if (postIts[i].columnId == id) {
          result.push(postIts[i]);
        }
      }
      return result;
    }),
    remove: jest.fn().mockResolvedValue(true),
    update: jest.fn((id, dto) => ({
      id,
      ...dto,
    })),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [PostitController],
      providers: [PostitService],
    })
      .overrideProvider(PostitService)
      .useValue(mockPostitService)
      .compile();

    controller = module.get<PostitController>(PostitController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should create a Postit', async () => {
    const dto = [
      { postitText: 'Get sample data for the test environment', postitVotes: 0, column: 1 },
      { postitText: 'Some issues during this week', postitVotes: 0, column: 2 },
    ];
    expect(controller.create(dto)).toEqual(dto);

    expect(mockPostitService.create).toHaveBeenCalledWith(dto);
  });

  it('should find a Postit with the Postit Id', async () => {
    const result = { id: 1, postitText: 'Meetings too long', postitVotes: 5, columnId: 2 };
    expect(controller.findOne('1')).toEqual(result);

    expect(mockPostitService.findOne).toHaveBeenCalled();
  });

  it('should find all Postits of one Column', async () => {
    const result = [
      { id: 2, postitText: 'Great Feedback', postitVotes: 5, columnId: 1 },
      { id: 3, postitText: 'Great Team vibes', postitVotes: 5, columnId: 1 },
      { id: 4, postitText: 'Excellent team spirit', postitVotes: 5, columnId: 1 },
    ];
    expect(controller.findOfColumn('1')).toEqual(result);

    expect(mockPostitService.findOfColumn).toHaveBeenCalled();
  });

  it('should delete a Postit with the given Id', async () => {
    expect(controller.deletePostit('1'))
      .resolves.toEqual({ deleted: true })
      .catch(err => err);

    expect(mockPostitService.remove).toHaveBeenCalled();
  });

  it('should update a Postit with the given Id', async () => {
    const dto = { postitText: 'Great Feedback of customer', postitVotes: 7, column: 1 };
    const result = { id: 1, postitText: 'Great Feedback of customer', postitVotes: 7, column: 1 };
    expect(controller.update('1', dto)).toEqual(result);

    expect(mockPostitService.update).toHaveBeenCalled();
  });
});
