import { z } from 'zod';

export const favoriteIdsSchema = z.array(z.string());
