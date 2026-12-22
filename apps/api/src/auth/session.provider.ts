import { ConfigService } from '@nestjs/config';
import session from 'express-session';

import {
  SESSION_COOKIE_NAME,
  SESSION_COOKIE_OPTIONS,
} from './session.config';

export const SESSION_MIDDLEWARE = Symbol('SESSION_MIDDLEWARE');

export const sessionProvider = {
  provide: SESSION_MIDDLEWARE,
  inject: [ConfigService],
  useFactory: (config: ConfigService) =>
    session({
      name: SESSION_COOKIE_NAME,
      secret: config.getOrThrow<string>('SESSION_SECRET'),
      resave: false,
      saveUninitialized: false,
      cookie: {
        ...SESSION_COOKIE_OPTIONS,
        maxAge: 1000 * 60 * 60 * 24,
      },
    }),
};
