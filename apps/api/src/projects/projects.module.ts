import { Module } from '@nestjs/common';
import { ProjectsService} from "./projects.service";
import { PrismaModule } from "../prisma/prisma.module";
import { ProjectsController } from "./projects.controller";
import { AuthModule } from "../auth/auth.module";
import { ProjectsGateway } from "./projects.gateway";

@Module({
  imports: [PrismaModule, AuthModule],
  controllers: [ProjectsController],
  providers: [ProjectsService, ProjectsGateway],
})
export class ProjectsModule {}
