import { PostitEntity } from './../postit/entities/postit.entity';
import { BoardEntity } from './../board/entities/board.entity';
import { ColumnEntity } from './entities/column.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Module } from '@nestjs/common';
import { ColumnService } from './column.service';
import { ColumnController } from './column.controller';

@Module({
  imports: [TypeOrmModule.forFeature([ColumnEntity, BoardEntity, PostitEntity])],
  controllers: [ColumnController],
  providers: [ColumnService],
})
export class ColumnModule {}
