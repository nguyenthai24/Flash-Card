import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { parseTypingSeed } from './seed-typing';

describe('parseTypingSeed', () => {
  const seedFile = join(__dirname, 'data', 'typing-a1.txt');

  it('parses the A1 typing seed file', async () => {
    const contents = await readFile(seedFile, 'utf8');
    const seed = parseTypingSeed(contents);

    expect(seed.course.level).toBe('A1');
    expect(seed.sentences).toHaveLength(15);
    expect(
      seed.sentences.every(
        (sentence) => sentence.chunksEn.join(' ') === sentence.textEn,
      ),
    ).toBe(true);
  });

  it('rejects chunks that do not match the sentence', async () => {
    const contents = await readFile(seedFile, 'utf8');
    const invalid = JSON.parse(contents) as {
      sentences: Array<{ chunksEn: string[] }>;
    };
    invalid.sentences[0].chunksEn = ['Incorrect', 'chunks'];

    expect(() => parseTypingSeed(JSON.stringify(invalid))).toThrow(
      'ordered chunks',
    );
  });

  it('rejects duplicate sentence positions', async () => {
    const contents = await readFile(seedFile, 'utf8');
    const invalid = JSON.parse(contents) as {
      sentences: Array<{ position: number }>;
    };
    invalid.sentences[1].position = invalid.sentences[0].position;

    expect(() => parseTypingSeed(JSON.stringify(invalid))).toThrow(
      'Duplicate sentence position',
    );
  });
});
