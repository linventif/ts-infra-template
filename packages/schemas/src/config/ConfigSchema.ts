import { z } from 'zod';

export const ConfigSchema = z.object({
  DEV: z.enum(['true', 'false']),

  MINIO_ENDPOINT: z.string().url(),
  MINIO_REGION: z.string(),
  MINIO_ACCESS_KEY: z.string(),
  MINIO_SECRET_KEY: z.string(),
});

export type ConfigInput = z.infer<typeof ConfigSchema>;
