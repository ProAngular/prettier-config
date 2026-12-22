import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

import { type Options, format, resolveConfig } from 'prettier';
import { describe, expect, it } from 'vitest';

interface FixtureResult {
  readonly expected: string;
  readonly formatted: string;
}

/**
 * Formats a fixture the way a consumer would: Prettier finds the repository's
 * one-line `.prettierrc.json`, which loads this package by name.
 */
async function setup(name: string, extension: string): Promise<FixtureResult> {
  const folder: string = join(import.meta.dirname, 'fixtures');
  const inputPath: string = join(folder, `${name}.input.${extension}`);
  const input: string = await readFile(inputPath, 'utf8');
  const options: Options | null = await resolveConfig(inputPath);

  return {
    expected: await readFile(
      join(folder, `${name}.expected.${extension}`),
      'utf8',
    ),
    formatted: await format(input, { ...options, filepath: inputPath }),
  };
}

describe('@proangular/prettier-config', (): void => {
  it('sorts imports into the documented groups', async (): Promise<void> => {
    const { expected, formatted }: FixtureResult = await setup(
      'import-order',
      'ts',
    );

    expect(formatted).toBe(expected);
  });

  it('wraps TypeScript after 80 characters', async (): Promise<void> => {
    const { expected, formatted }: FixtureResult = await setup(
      'line-width',
      'ts',
    );

    expect(formatted).toBe(expected);
  });

  it('rewraps Markdown prose to 80 characters', async (): Promise<void> => {
    const { expected, formatted }: FixtureResult = await setup('prose', 'md');

    expect(formatted).toBe(expected);
  });

  it('formats Angular templates with control flow', async (): Promise<void> => {
    const { expected, formatted }: FixtureResult = await setup(
      'template',
      'html',
    );

    expect(formatted).toBe(expected);
  });
});
