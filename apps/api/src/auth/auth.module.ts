import { Module } from '@nestjs/common';
import { AuthService} from "./auth.service";
import { PrismaModule } from "../prisma/prisma.module";
import { AuthController } from "./auth.controller";
import { SessionAuthGuard } from "./guards/session-auth.guard";
import {SESSION_MIDDLEWARE, sessionProvider} from "./session.provider";

@Module({
  imports: [PrismaModule],
  controllers: [AuthController],
  providers: [
    AuthService,
    SessionAuthGuard,
    sessionProvider
  ],
  exports: [
    AuthService,
    SessionAuthGuard,
    SESSION_MIDDLEWARE
  ],
})
export class AuthModule {}
