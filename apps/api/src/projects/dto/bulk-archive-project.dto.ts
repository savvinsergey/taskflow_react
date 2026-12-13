import { ApiProperty } from '@nestjs/swagger';
import {
  ArrayMaxSize,
  ArrayUnique,
  IsArray,
  IsUUID,
} from 'class-validator';

export class BulkArchiveProjectsDto {
  @ApiProperty({
    type: [String],
    maxItems: 100,
    example: ['11111111-1111-4111-8111-111111111111'],
  })
  @IsArray()
  @ArrayMaxSize(100)
  @ArrayUnique()
  @IsUUID('4', { each: true })
  ids!: string[];
}
