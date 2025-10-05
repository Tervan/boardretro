import { BoardEntity } from 'board/entities/board.entity';
import { getRepositoryToken } from '@nestjs/typeorm';
import { BoardController } from './../src/board/board.controller';
import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import * as request from 'supertest';
import { BoardService } from 'board/board.service';
import { Repository } from 'typeorm';

describe('BoardController (e2e)', () => {
  let app: INestApplication;

  const mockBoardHash = { id: 1, boardName: 'Plum Slug', votes: 3, boardHashId: 'fhgsfhfgfdhd', userId: 1 };

  const mockBoardRepository = {
    create: jest.fn().mockImplementation(dto => dto),
    save: jest.fn().mockImplementation(board => Promise.resolve({ ...board })),
    findOne: jest.fn().mockResolvedValue(mockBoardHash),
    delete: jest.fn().mockResolvedValue(true),
  };

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [],
      controllers: [BoardController],
      providers: [
        BoardService,
        {
          provide: getRepositoryToken(BoardEntity),
          useClass: Repository,
        },
      ],
    })
      .overrideProvider(getRepositoryToken(BoardEntity))
      .useValue(mockBoardRepository)
      .compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  it('/board (POST)', () => {
    return request(app.getHttpServer())
      .post('/board')
      .send({ boardName: 'Test', votes: 3 })
      .expect('Content-Type', /json/)
      .expect(201)
      .then(response => {
        expect(response.body).toEqual({
          boardName: 'Test',
          votes: 3,
          boardHashId: expect.any(String),
        });
      });
  });

  it('/board/byHash/:boardHashId (GET)', () => {
    return request(app.getHttpServer())
      .get('/board/byHash/fhgsfhfgfdhd')
      .expect('Content-Type', /json/)
      .expect(200)
      .expect(mockBoardHash);
  });

  it('board/:id (DELETE)', () => {
    return request(app.getHttpServer()).delete('/board/1').expect(200);
  });
});
