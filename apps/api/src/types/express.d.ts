import type { CurrentUser } from 'contracts';

declare global {
  namespace Express {
    interface Request {
      user?: CurrentUser;
    }
  }
}
