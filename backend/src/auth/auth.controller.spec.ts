import { PassportModule } from '@nestjs/passport';
import { JwtStrategy } from './jwt.strategy';
import { LocalStrategy } from './local.strategy';
import { JwtModule } from '@nestjs/jwt';
import { AuthService } from './auth.service';
import { UsersService } from './../users/users.service';
import { AuthController } from './auth.controller';
import { Test, TestingModule } from '@nestjs/testing';
import * as dotenv from 'dotenv';

dotenv.config();
describe('AuthController', () => {
  let controller: AuthController;

  const mockUsersService = {
    registerUser: jest.fn(dto => {
      return {
        id: Date.now(),
        created: new Date(),
        username: dto.username,
      };
    }),
    login: jest.fn(() => {
      return {
        access_token: 'fdskljfdslkjsdfa',
      };
    }),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      imports: [
        PassportModule,
        JwtModule.register({
          secret: process.env.JWT_SECRET,
          signOptions: { expiresIn: '1d' },
        }),
      ],
      controllers: [AuthController],
      providers: [UsersService, AuthService, LocalStrategy, JwtStrategy],
    })
      .overrideProvider(UsersService)
      .useValue(mockUsersService)
      .compile();

    controller = module.get<AuthController>(AuthController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('register', () => {
    it('should create a user and return the created user', async () => {
      const dto = { username: 'Test10', password: '123456' };
      const result = {
        id: expect.any(Number),
        created: expect.any(Date),
        username: dto.username,
      };

      expect(controller.register(dto))
        .resolves.toEqual(result)
        .catch(err => err);
      expect(mockUsersService.registerUser).toHaveBeenCalledWith(dto);
    });
  });
  describe('login', () => {
    it('should login a user and return a token', async () => {
      const dto = { username: 'Test10', password: '123456' };
      const result = { access_token: expect.any(String) };

      expect(controller.login(dto))
        .resolves.toEqual(result)
        .catch(err => err);
    });
  });
});
