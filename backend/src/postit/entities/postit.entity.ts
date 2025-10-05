import { ColumnEntity } from './../../column/entities/column.entity';
import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';

@Entity('postit')
export class PostitEntity {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column('text')
  postitText!: string;

  @Column('int')
  postitVotes!: number;

  @ManyToOne(() => ColumnEntity, (Column: ColumnEntity) => Column.postits, {
    onDelete: 'CASCADE',
  })
  column!: number;
}
