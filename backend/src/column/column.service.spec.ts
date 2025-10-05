import { ColumnEntity } from './entities/column.entity';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Test, TestingModule } from '@nestjs/testing';
import { ColumnService } from './column.service';

describe('ColumnService', () => {
  let service: ColumnService;

  const oneColumn = { id: 1, columnName: 'Went not so well', boardId: 1 };

  const mockColumns = [
    { id: 1, columnName: 'Went well', boardId: 1 },
    { id: 2, columnName: 'Went bad', boardId: 1 },
    { id: 3, columnName: 'Action Items', boardId: 2 },
  ];

  const mockColumnRepository = {
    create: jest.fn().mockImplementation(dto => dto),
    save: jest.fn().mockImplementation(column => Promise.resolve([{ ...column }])),
    find: jest.fn().mockResolvedValue(mockColumns),
    findOne: jest.fn().mockResolvedValue(oneColumn),
    update: jest.fn().mockImplementation((id, dto) => ({
      id,
      ...dto,
    })),
    delete: jest.fn().mockResolvedValue(true),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ColumnService,
        {
          provide: getRepositoryToken(ColumnEntity),
          useValue: mockColumnRepository,
        },
      ],
    }).compile();

    service = module.get<ColumnService>(ColumnService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should create new columns', async () => {
    const dto = [
      { columnName: 'Went good', board: 1 },
      { columnName: 'Went not so well', board: 1 },
    ];

    expect(await service.create(dto)).toEqual(dto);

    expect(mockColumnRepository.create).toHaveBeenCalledTimes(2);
  });

  it('should find Columns of Boards', async () => {
    expect(await service.findOfBoard(1)).toEqual(mockColumns);

    expect(mockColumnRepository.find).toHaveBeenCalled();
  });

  it('should find one Column by Column Id', async () => {
    expect(await service.findOne(1)).toEqual(oneColumn);

    expect(mockColumnRepository.findOne).toHaveBeenCalled();
  });

  it('should update the ColumnName of a Column', async () => {
    const dto = { columnName: 'Went not so well', boardId: 1 };
    const result = { id: 1, columnName: 'Went not so well', boardId: 1 };
    expect(await service.update(1, dto)).toEqual(result);

    expect(mockColumnRepository.update).toHaveBeenCalled();
  });

  it('should remove one Column by Column Id', async () => {
    expect(service.remove(1))
      .resolves.toEqual({ deleted: true })
      .catch(err => err);

    expect(mockColumnRepository.delete).toHaveBeenCalled();
  });
});
