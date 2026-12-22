import {Body, Controller, Get, Header, HttpCode, Post, Req, Res, UnauthorizedException} from "@nestjs/common";
import {
  ApiTags,
  ApiOperation,
  ApiOkResponse, ApiUnauthorizedResponse, ApiNoContentResponse,
} from "@nestjs/swagger";
import type { Request, Response } from 'express';
import {LoginDto} from "./dto/login.dto";
import {AuthService} from "./auth.service";
import {LoginResponseDto} from "./dto/login-reponse.dto";
import {SESSION_COOKIE_NAME, SESSION_COOKIE_OPTIONS} from "./session.config";
import {EventEmitter2} from "@nestjs/event-emitter";
import {SESSION_DESTROYED, SessionDestroyedEvent} from "./events/session-destroyed.event";

@ApiTags('Auth')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService,
              private readonly eventEmitter: EventEmitter2) {}

  @Post('login')
  @HttpCode(204)
  @ApiOperation({ summary: 'Авторизация пользователя' })
  @ApiNoContentResponse()
  @ApiUnauthorizedResponse()
  async auth(@Body() dto: LoginDto, @Req() request: Request): Promise<void> {
    const user = await this.authService.validateCredentials(dto.email, dto.password);

    await new Promise<void>((done, fail) => {
      request.session.regenerate((err) =>
        (err ? fail(err) : done())
      );
    });

    request.session.userId = user.id;

    await new Promise<void>((resolve, reject) => {
      request.session.save((err) =>
        err ? reject(err) : resolve()
      );
    });
  }

  @Get('me')
  @Header('Cache-Control', 'no-store')
  @ApiOperation({ summary: 'Получение текущего пользователя' })
  @ApiOkResponse({ type: LoginResponseDto })
  @ApiUnauthorizedResponse()
  async me(@Req() request: Request) {
    const userId = request.session.userId;

    if (!userId) {
      throw new UnauthorizedException('Пользователь не авторизован');
    }

    return this.authService.getCurrentUser(userId);
  }

  @Post('logout')
  @HttpCode(204)
  @ApiOperation({ summary: 'Завершение сессии' })
  @ApiNoContentResponse()
  async logout(
    @Req() request: Request,
    @Res({ passthrough: true }) response: Response
  ): Promise<void> {
    const sessionId = request.sessionID;
    await new Promise<void>((resolve, reject) => {
      request.session.destroy((err) =>
        err ? reject(err) : resolve()
      );
    });

    response.clearCookie(
      SESSION_COOKIE_NAME,
      SESSION_COOKIE_OPTIONS
    );

    this.eventEmitter.emit(SESSION_DESTROYED, {
      sessionId
    } satisfies SessionDestroyedEvent);
  }
}
