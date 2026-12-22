import {
  WebSocketGateway,
  WebSocketServer,
  OnGatewayConnection,
  OnGatewayDisconnect, OnGatewayInit,
} from '@nestjs/websockets';
import { Logger } from '@nestjs/common';
import type { Server, Socket } from 'socket.io';
import type {Project, ServerToClientEvents} from 'contracts';
import { Inject } from '@nestjs/common';
import type { Request, RequestHandler } from 'express';
import {SESSION_MIDDLEWARE} from "../auth/session.provider";
import {AuthService} from "../auth/auth.service";
import {OnEvent} from "@nestjs/event-emitter";
import {SESSION_DESTROYED, type SessionDestroyedEvent} from "../auth/events/session-destroyed.event";

@WebSocketGateway({
  cors: {
    origin: [
      'http://localhost:8100',
      'http://localhost:4200',
    ],
    credentials: true,
  },
})
export class ProjectsGateway
  implements OnGatewayConnection, OnGatewayDisconnect, OnGatewayInit {
  private readonly logger = new Logger(ProjectsGateway.name);

  constructor(@Inject(SESSION_MIDDLEWARE)
              private readonly sessionMiddleware: RequestHandler,
              private readonly authService: AuthService,) {}

  @WebSocketServer()
  server!: Server<Record<string, never>, ServerToClientEvents>;

  handleConnection(client: Socket): void {
    this.logger.log(`Client connected: ${client.id}`);
  }

  handleDisconnect(client: Socket): void {
    this.logger.log(`Client disconnected: ${client.id}`);
  }

  afterInit(
    server: Server<Record<string, never>, ServerToClientEvents>
  ): void {
    server.engine.use(this.sessionMiddleware);
    server.use(async (socket, next) => {
      const request = socket.request as unknown as Request;
      const userId = request.session?.userId;

      try {
        if (!userId) {
          return next(new Error('Unauthorized'));
        }

        const user = await this.authService.getCurrentUser(userId);

        socket.data.userId = user.id;

        await socket.join(`session:${request.sessionID}`);

        next();
      } catch {
        return next(new Error('Unauthorized'));
      }
    });
  }

  @OnEvent(SESSION_DESTROYED)
  handleSessionDestroyed(event: SessionDestroyedEvent): void {
    this.server
      .in(`session:${event.sessionId}`)
      .disconnectSockets(true);
  }

  projectCreated(project: Project): void {
    this.server.emit('project.created', project);
  }

  projectUpdated(project: Project): void {
    this.server.emit('project.updated', project);
  }

  projectDeleted(id: Project['id']): void {
    this.server.emit('project.deleted', { id });
  }

  projectsArchived(ids: Project['id'][]): void {
    this.server.emit('projects.archived', { ids });
  }
}
