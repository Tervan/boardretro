import { PostitEntity } from './entities/postit.entity';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Test, TestingModule } from '@nestjs/testing';
import { PostitService } from './postit.service';

describe('PostitService', () => {
  let service: PostitService;

  const onePostit = { id: 1, postitText: 'Meetings too long', postitVotes: 0, columnId: 2 };

  const mockPostits = [
    { id: 1, postitText: 'Meetings too long', postitVotes: 5, columnId: 2 },
    { id: 2, postitText: 'Great Feedback', postitVotes: 5, columnId: 1 },
    { id: 3, postitText: 'Great Team vibes', postitVotes: 5, columnId: 1 },
    { id: 4, postitText: 'Excellent team spirit', postitVotes: 5, columnId: 1 },
  ];

  const mockPostitRepository = {
    create: jest.fn().mockImplementation(dto => dto),
    save: jest.fn().mockImplementation(postit => Promise.resolve([{ ...postit }])),
    findOne: jest.fn().mockResolvedValue(onePostit),
    find: jest.fn().mockResolvedValue(mockPostits),
    delete: jest.fn().mockResolvedValue(true),
    update: jest.fn().mockImplementation((id, dto) => ({
      id,
      ...dto,
    })),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        PostitService,
        {
          provide: getRepositoryToken(PostitEntity),
          useValue: mockPostitRepository,
        },
      ],
    }).compile();

    service = module.get<PostitService>(PostitService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should create new Postits', async () => {
    const dto = [
      { postitText: 'Get sample data for the test environment', postitVotes: 0, column: 1 },
      { postitText: 'Some issues during this week', postitVotes: 0, column: 2 },
    ];

    expect(await service.create(dto)).toEqual(dto);

    expect(mockPostitRepository.create).toHaveBeenCalledTimes(2);
  });

  it('should find one Postit by Postit Id', async () => {
    expect(await service.findOne(1)).toEqual(onePostit);

    expect(mockPostitRepository.findOne).toHaveBeenCalled();
  });

  it('should find all Postits of Column', async () => {
    expect(await service.findOfColumn(1)).toEqual(mockPostits);

    expect(mockPostitRepository.find).toHaveBeenCalled();
  });

  it('should remove one Postit by Postit Id', async () => {
    expect(service.remove(1))
      .resolves.toEqual({ deleted: true })
      .catch(err => err);

    expect(mockPostitRepository.delete).toHaveBeenCalled();
  });

  it('should update one Postit with the given Id', async () => {
    const dto = { postitText: 'Meetings too long', postitVotes: 0, columnId: 2 };
    const result = { id: 1, postitText: 'Meetings too long', postitVotes: 0, columnId: 2 };
    expect(await service.update(1, dto)).toEqual(result);

    expect(mockPostitRepository.update).toHaveBeenCalled();
  });
});
