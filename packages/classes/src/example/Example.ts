import { type ExampleInput, ExampleSchema } from '@schemas/example/Example.js';

export class Example {
  public readonly num: number;
  public readonly str: number;

  private constructor(data: ExampleInput) {
    const parsed = ExampleSchema.parse(data);
    this.num = parsed.num;
    this.str = parsed.str;
  }

  public static from(data: unknown): ExampleSchema {
    return new ExampleSchema(data as ExampleInput);
  }
}
