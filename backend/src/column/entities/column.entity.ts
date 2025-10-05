import { PostitEntity } from './../../postit/entities/postit.entity';
import { BoardEntity } from './../../board/entities/board.entity';
import { Column, Entity, ManyToOne, OneToMany, PrimaryGeneratedColumn } from 'typeorm';

@Entity('column')
export class ColumnEntity {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column('text')
  columnName!: string;

  @ManyToOne(() => BoardEntity, (board: BoardEntity) => board.columns, {
    onDelete: 'CASCADE',
  })
  board!: number;

  @OneToMany(() => PostitEntity, (postits: PostitEntity) => postits.column)
  postits!: PostitEntity[];
}
