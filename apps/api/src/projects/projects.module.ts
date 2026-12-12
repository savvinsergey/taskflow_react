import { Module } from '@nestjs/common';
import { ProjectsService} from "./projects.service";
import { PrismaModule } from "../prisma/prisma.module";
import { ProjectsController } from "./projects.controller";

@Module({
  imports: [PrismaModule],
  controllers: [ProjectsController],
  providers: [ProjectsService],
})
export class ProjectsModule {}
