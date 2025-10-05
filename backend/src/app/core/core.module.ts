import { Global, Module } from '@nestjs/common';
import { ClassSerializerInterceptor } from '@devon4node/common/serializer';
import { APP_INTERCEPTOR, APP_FILTER } from '@nestjs/core';
import { WinstonLogger } from '../shared/logger/winston.logger';
import { BusinessLogicFilter } from '../shared/filters/business-logic.filter';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from 'auth/auth.module';
import { UsersModule } from 'users/users.module';

@Global()
@Module({
  imports: [UsersModule, AuthModule, TypeOrmModule.forRoot()],
  controllers: [],
  providers: [
    { provide: APP_FILTER, useClass: BusinessLogicFilter },
    { provide: APP_INTERCEPTOR, useClass: ClassSerializerInterceptor },
    WinstonLogger,
  ],
  exports: [UsersModule, AuthModule, WinstonLogger],
})
export class CoreModule {}
