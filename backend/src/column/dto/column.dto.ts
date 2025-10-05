import { ApiProperty } from '@nestjs/swagger';

export class ColumnDto {
  @ApiProperty({ type: String, description: 'colummn name' })
  columnName!: string;
  @ApiProperty({ type: Number, description: 'ID of associated board' })
  board!: number;
}
