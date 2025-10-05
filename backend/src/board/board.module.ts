import { ColumnEntity } from './../column/entities/column.entity';
import { BoardEntity } from './entities/board.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Module } from '@nestjs/common';
import { BoardService } from './board.service';
import { BoardController } from './board.controller';
import { User } from 'users/user.entity';

@Module({
  imports: [TypeOrmModule.forFeature([BoardEntity, ColumnEntity, User])],
  controllers: [BoardController],
  providers: [BoardService],
})
export class BoardModule {}
