import { UserRO } from './user.dto';
import { BeforeInsert, Column, CreateDateColumn, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { BoardEntity } from 'board/entities/board.entity';

@Entity('user')
export class User {
  @PrimaryGeneratedColumn()
  id!: number;

  @CreateDateColumn()
  created!: Date;

  @Column({
    unique: true,
  })
  username!: string;

  @Column()
  password!: string;

  @OneToMany(() => BoardEntity, (board: BoardEntity) => board.user)
  boards!: BoardEntity[];

  @BeforeInsert()
  async hashPassword() {
    this.password = await bcrypt.hash(this.password, 10);
  }

  toResponseObject(): UserRO {
    const { id, created, username } = this;
    const responseObject: any = { id, created, username };

    if (this.boards) {
      responseObject.boards = this.boards;
    }
    return responseObject;
  }
}
