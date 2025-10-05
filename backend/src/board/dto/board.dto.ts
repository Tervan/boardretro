import { ApiProperty } from '@nestjs/swagger';

export class BoardDto {
  @ApiProperty({ type: String, description: 'boardName' })
  boardName!: string;
  @ApiProperty({ type: Number, description: 'votes' })
  votes!: number;
}
