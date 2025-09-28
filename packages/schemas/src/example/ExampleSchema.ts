import { z } from 'zod';
import { extendZodWithOpenApi } from 'zod-openapi';

extendZodWithOpenApi(z);

export const ExampleSchema = z
  .object({
    num: z.number().openapi({
      example: 0,
      description: 'A number',
    }),
    str: z.string().openapi({
      example: 'example',
      description: 'A string',
    }),
  })
  .openapi({ ref: 'Example' });

export type ExampleInput = z.infer<typeof ExampleSchema>;