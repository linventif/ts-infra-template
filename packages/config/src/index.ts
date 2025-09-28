import dotenv from 'dotenv';
import { ZodError } from 'zod';
import { type ConfigInput, ConfigSchema } from '@schemas/config/ConfigSchema';

dotenv.config();

let config: ConfigInput;

try {
  config = ConfigSchema.parse(process.env);
} catch (err) {
  if (err instanceof ZodError) {
    console.error('❌  Invalid environment variables:\n');

    for (const issue of err.errors) {
      console.error(`  → ${issue.path.join('.')} [${issue.code}]: ${issue.message}`);
    }

    console.error('\nFix the environment variables and try again.\n');
    process.exit(1);
  }

  throw err;
}

export { config };
