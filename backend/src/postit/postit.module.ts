import { ColumnEntity } from './../column/entities/column.entity';
import { PostitEntity } from './entities/postit.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Module } from '@nestjs/common';
import { PostitService } from './postit.service';
import { PostitController } from './postit.controller';

@Module({
  imports: [TypeOrmModule.forFeature([PostitEntity, ColumnEntity])],
  controllers: [PostitController],
  providers: [PostitService],
})
export class PostitModule {}
