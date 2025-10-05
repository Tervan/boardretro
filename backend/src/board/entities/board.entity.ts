import { ColumnEntity } from './../../column/entities/column.entity';
import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn, OneToMany, ManyToOne } from 'typeorm';
import { User } from 'users/user.entity';

@Entity('board')
export class BoardEntity {
  @PrimaryGeneratedColumn()
  id!: number;

  @CreateDateColumn()
  created!: Date;

  @Column('text')
  boardName!: string;

  @Column('text')
  boardHashId!: string;

  @Column('int')
  votes!: number;

  @Column({ default: '00' })
  minute!: string;

  @Column({ default: '00' })
  second!: string;

  @Column({ default: 'false' })
  isTimerRunning!: boolean;

  @OneToMany(() => ColumnEntity, (columns: ColumnEntity) => columns.board)
  columns!: ColumnEntity[];

  @ManyToOne(() => User, (user: User) => user.boards, {
    onDelete: 'CASCADE',
  })
  user!: User;
}
