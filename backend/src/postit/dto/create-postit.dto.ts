import { ApiProperty } from '@nestjs/swagger';

export class CreatePostitDto {
  @ApiProperty({ type: String, description: 'postit content' })
  postitText!: string;
  @ApiProperty({ type: Number, description: 'number of votes the postit currently has' })
  postitVotes!: number;
  @ApiProperty({ type: Number, description: 'ID of associated column' })
  column!: number;
}
