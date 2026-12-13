import { Transform } from 'class-transformer';
import {IsOptional, IsString, MaxLength} from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsEnum, IsIn } from 'class-validator';
import { ProjectStatus } from '../../generated/prisma/enums';

export class GetProjectsQueryDto {
  @ApiPropertyOptional({
    description: 'Поиск по части названия',
    maxLength: 100,
    example: 'website',
  })
  @IsOptional()
  @Transform(({ value }) =>
    typeof value === 'string' ? value.trim() : value
  )
  @IsString()
  @MaxLength(100)
  search?: string;

  @ApiPropertyOptional({
    enum: ['asc', 'desc'],
    default: 'asc',
  })
  @IsOptional()
  @IsIn(['asc', 'desc'])
  sort?: 'asc' | 'desc';

  @ApiPropertyOptional({ enum: ProjectStatus })
  @IsOptional()
  @IsEnum(ProjectStatus)
  status?: ProjectStatus;
}
