import { ApiProperty } from '@nestjs/swagger';
import { BoardEntity } from 'board/entities/board.entity';
import { IsNotEmpty } from 'class-validator';

export class UserDTO {
  @IsNotEmpty()
  @ApiProperty({ type: String, description: 'username' })
  username!: string;
  @IsNotEmpty()
  @ApiProperty({ type: String, description: 'password' })
  password!: string;
}

export class UserRO {
  id!: number;
  username!: string;
  created!: Date;
  boards?: BoardEntity[];
}

export class UserResponse {
  @IsNotEmpty()
  @ApiProperty({ type: Number, description: 'UserId' })
  userId!: number;

  @IsNotEmpty()
  @ApiProperty({ type: String, description: 'username' })
  username!: string;
  user: any;
}
