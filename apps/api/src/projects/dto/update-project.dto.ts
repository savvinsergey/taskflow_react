import {ApiProperty, ApiPropertyOptional, PartialType} from '@nestjs/swagger';
import {IsEnum, IsInt, Min, ValidateIf} from 'class-validator';
import { ProjectStatus } from '../../generated/prisma/enums';
import { CreateProjectDto } from './create-project.dto';

export class UpdateProjectDto extends PartialType(
  CreateProjectDto,
  { skipNullProperties: false }
) {
  @ApiPropertyOptional({ enum: ProjectStatus })
  @ValidateIf((_object, value) => value !== undefined)
  @IsEnum(ProjectStatus)
  status?: ProjectStatus;

  @ApiProperty({ example: 1 })
  @IsInt()
  @Min(1)
  version!: number;
}
