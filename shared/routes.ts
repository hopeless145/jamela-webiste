import { z } from 'zod';
import { items } from './schema';

export const errorSchemas = {
  notFound: z.object({ message: z.string() }),
  internal: z.object({ message: z.string() }),
};

export const api = {
  items: {
    list: {
      method: 'GET' as const,
      path: '/api/items' as const,
      responses: {
        200: z.array(z.custom<typeof items.$inferSelect>()),
      },
    },
    getByCategory: {
      method: 'GET' as const,
      path: '/api/items/category/:category' as const,
      responses: {
        200: z.array(z.custom<typeof items.$inferSelect>()),
      }
    }
  },
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}

export type ItemsListResponse = z.infer<typeof api.items.list.responses[200]>;
