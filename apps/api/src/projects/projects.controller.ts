import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  Query,
  UseGuards
} from "@nestjs/common";
import {
  ApiTags,
  ApiOperation,
  ApiOkResponse,
  ApiNotFoundResponse,
  ApiCreatedResponse,
  ApiBadRequestResponse,
  ApiNoContentResponse,
  ApiParam, ApiUnauthorizedResponse
} from "@nestjs/swagger"
import {ProjectsService} from "./projects.service";
import {CreateProjectDto} from "./dto/create-project.dto";
import {UpdateProjectDto} from "./dto/update-project.dto";
import {BulkArchiveProjectsDto} from "./dto/bulk-archive-project.dto";
import {ProjectResponseDto} from "./dto/project-response.dto";
import {GetProjectsQueryDto} from "./dto/get-projects.dto";
import {SessionAuthGuard} from "../auth/guards/session-auth.guard";

@ApiTags('Projects')
@Controller('projects')
@UseGuards(SessionAuthGuard)
@ApiUnauthorizedResponse()
export class ProjectsController {
  constructor(private readonly projectsService: ProjectsService) {}

  @Get()
  @ApiOperation({ summary: 'Получить проекты' })
  @ApiOkResponse({ type: ProjectResponseDto, isArray: true })
  findAll(@Query() query: GetProjectsQueryDto) {
    return this.projectsService.findAll(query);
  }

  @Get(':id')
  @ApiParam({ name: 'id', type: String, format: 'uuid' })
  @ApiOkResponse({ type: ProjectResponseDto })
  @ApiNotFoundResponse({ description: 'Проект не найден' })
  findOne(@Param('id', new ParseUUIDPipe()) id: string) {
    return this.projectsService.findOne(id);
  }

  @Post()
  @ApiCreatedResponse({ type: ProjectResponseDto })
  @ApiBadRequestResponse({ description: 'Ошибка валидации' })
  create(@Body() dto: CreateProjectDto) {
    return this.projectsService.create(dto);
  }

  @Patch(':id')
  @ApiParam({ name: 'id', type: String, format: 'uuid' })
  @ApiOkResponse({ type: ProjectResponseDto })
  @ApiBadRequestResponse({ description: 'Ошибка валидации' })
  @ApiNotFoundResponse({ description: 'Проект не найден' })
  update(
    @Param('id', new ParseUUIDPipe()) id: string,
    @Body() dto: UpdateProjectDto
  ) {
    return this.projectsService.update(id, dto);
  }

  @Delete(':id')
  @ApiParam({ name: 'id', type: String, format: 'uuid' })
  @HttpCode(204)
  @ApiNoContentResponse({ description: 'Операция выполнена' })
  @ApiNotFoundResponse({ description: 'Проект не найден' })
  async delete(@Param('id', new ParseUUIDPipe()) id: string) {
    await this.projectsService.delete(id);
  }

  @Post('bulk-archive')
  @HttpCode(204)
  @ApiNoContentResponse({ description: 'Операция выполнена' })
  @ApiNotFoundResponse({ description: 'Проект не найден' })
  async archiveMany(
    @Body() dto: BulkArchiveProjectsDto
  ): Promise<void> {
    await this.projectsService.archiveMany(dto.ids);
  }
}
