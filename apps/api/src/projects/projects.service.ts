import {BadRequestException, ConflictException, Injectable, NotFoundException} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateProjectDto } from "./dto/create-project.dto";
import {Prisma} from "../generated/prisma/client";
import {UpdateProjectDto} from "./dto/update-project.dto";
import {GetProjectsQueryDto} from "./dto/get-projects.dto";
import {ProjectsGateway} from "./projects.gateway";
import {toProject} from "./mappers/project.mapper";

@Injectable()
export class ProjectsService {
  constructor(private readonly prisma: PrismaService,
              private readonly projectsGateway: ProjectsGateway) {}

  findAll({ search,
            status,
            sort = 'asc'
  }: GetProjectsQueryDto) {
    return this.prisma.project.findMany({
      where: {
        ...(search && {
              name: {
                contains: search,
                mode: 'insensitive' as const,
              },
            }
        ),
        ...(status && { status }),
      },
      orderBy: [
        { name: sort },
        { id: 'asc' },
      ],
    });
  }

  async findOne(id: string) {
    const project = await this.prisma.project.findUnique({
      where: { id }
    });

    if (!project) {
      throw new NotFoundException('Проект не найден');
    }

    return project;
  }

  async create(dto: CreateProjectDto) {
    try {
      const project =  await this.prisma.project.create({
        data: {
          name: dto.name,
          description: dto.description,
        },
      });

      this.projectsGateway.projectCreated(
        toProject(project)
      );

      return project;
    } catch(error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2002'
      ) {
        throw new ConflictException({
          message: 'Проект с таким названием уже существует',
          fieldErrors: {
            name: 'Проект с таким названием уже существует',
          },
        });
      }

      throw error;
    }
  }

  async delete(id: string) {
    try {
      await this.prisma.project.delete({
        where: { id }
      });

      this.projectsGateway.projectDeleted(id);
    } catch(error: unknown) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2025'
      ) {
        throw new NotFoundException('Проект не найден');
      }

      throw error;
    }
  }

  async update(id: string, dto: UpdateProjectDto) {
    if (
      dto.name === undefined &&
      dto.description === undefined &&
      dto.status === undefined
    ) {
      throw new BadRequestException('Не переданы поля для обновления');
    }

    try {
      const project = await this.prisma.project.update({
        where: {
          id,
          version: dto.version
        },
        data: {
          ...(dto.name !== undefined && { name: dto.name }),
          ...(dto.description !== undefined && {
            description: dto.description,
          }),
          ...(dto.status !== undefined && { status: dto.status }),
          version: { increment: 1 },
        },
      });

      this.projectsGateway.projectUpdated(
        toProject(project)
      );

      return project;
    } catch (error: unknown) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2025'
      ) {
        const projectExisted = await this.prisma.project.findUnique({
          where: { id }
        });

        if (!projectExisted) {
          throw new NotFoundException('Проект не найден');
        }

        throw new ConflictException({
          code: 'PROJECT_VERSION_CONFLICT',
          message: 'Проект был изменён другим пользователем',
          currentProject: toProject(projectExisted),
        });
      }

      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2002'
      ) {
        throw new ConflictException({
          message: 'Проект с таким названием уже существует',
          fieldErrors: {
            name: 'Проект с таким названием уже существует',
          },
        });
      }

      throw error;
    }
  }

  async archiveMany(ids: string[]): Promise<void> {
    if (ids.length === 0) return;

    await this.prisma.$transaction(async (tx) => {
      await tx.project.updateMany({
        where: {
          id: { in: ids },
          status: 'active',
        },
        data: {
          status: 'archived',
          version: { increment: 1 },
        },
      });

      const existingCount = await tx.project.count({
        where: {
          id: { in: ids },
        },
      });

      if (existingCount !== ids.length) {
        throw new NotFoundException('Один из проектов не найден');
      }
    });

    this.projectsGateway.projectsArchived(ids);
  }
}
