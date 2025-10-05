import { Test, TestingModule } from '@nestjs/testing';
import { ColumnController } from './column.controller';
import { ColumnService } from './column.service';

describe('ColumnController', () => {
  let controller: ColumnController;

  const columns = [
    { id: 1, columnName: 'Went well', boardId: 1 },
    { id: 2, columnName: 'Went bad', boardId: 1 },
    { id: 3, columnName: 'Action Items', boardId: 2 },
  ];

  const mockColumnService = {
    create: jest.fn(dto => dto),
    findOfBoard: jest.fn(id => {
      let result = new Array();
      for (let i = 0; i < columns.length; i++) {
        if (columns[i].boardId == id) {
          result.push(columns[i]);
        }
      }
      return result;
    }),
    findOne: jest.fn(id => {
      for (var val of columns) {
        if ((val.id = id)) {
          return val;
        }
      }
    }),
    update: jest.fn((id, dto) => ({
      id,
      ...dto,
    })),
    remove: jest.fn().mockResolvedValue(true),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ColumnController],
      providers: [ColumnService],
    })
      .overrideProvider(ColumnService)
      .useValue(mockColumnService)
      .compile();

    controller = module.get<ColumnController>(ColumnController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should create Columns', async () => {
    const dto = [
      { columnName: 'More Of', board: 3 },
      { columnName: 'Less Of', board: 3 },
      { columnName: 'Keep Doing', board: 3 },
    ];
    expect(controller.create(dto)).toEqual(dto);

    expect(mockColumnService.create).toHaveBeenCalledWith(dto);
  });

  it('should find all Columns of one Board by BoardId', async () => {
    const result = [
      { id: 1, columnName: 'Went well', boardId: 1 },
      { id: 2, columnName: 'Went bad', boardId: 1 },
    ];

    expect(controller.findOfBoard('1')).toEqual(result);

    expect(mockColumnService.findOfBoard).toHaveBeenCalled();
  });

  it('should find one Column by Column Id', async () => {
    const result = { id: 1, columnName: 'Went well', boardId: 1 };
    expect(controller.findOne('1')).toEqual(result);

    expect(mockColumnService.findOne).toHaveBeenCalled();
  });

  it('should update the Name of one Column', async () => {
    const dto = { columnName: 'Went bad', boardId: 1 };
    const result = { id: 1, columnName: 'Went bad', boardId: 1 };
    expect(controller.update('1', dto)).toEqual(result);

    expect(mockColumnService.update).toHaveBeenCalled();
  });

  it('should delete the Column with the given Id', async () => {
    expect(controller.remove('1'))
      .resolves.toEqual({ deleted: true })
      .catch(err => err);

    expect(mockColumnService.remove).toHaveBeenCalled();
  });
});
