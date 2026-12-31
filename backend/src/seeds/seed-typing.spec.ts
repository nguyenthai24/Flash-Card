import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { parseTypingSeed } from './seed-typing';

describe('parseTypingSeed', () => {
  const seedFile = join(__dirname, 'data', 'typing-a1.txt');

  it('parses the A1 typing seed file', async () => {
    const contents = await readFile(seedFile, 'utf8');
    const seed = parseTypingSeed(contents);
    const lessons = seed.units.flatMap((unit) => unit.lessons);
    const sentences = lessons.flatMap((lesson) => lesson.sentences);

    expect(seed.course.level).toBe('A1');
    expect(seed.units).toHaveLength(12);
    expect(lessons).toHaveLength(36);
    expect(sentences).toHaveLength(360);
    expect(lessons.every((lesson) => lesson.sentences.length === 10)).toBe(
      true,
    );
    expect(
      sentences.every(
        (sentence) => sentence.chunksEn.join(' ') === sentence.textEn,
      ),
    ).toBe(true);
  });

  it('rejects malformed sentence pairs', async () => {
    const contents = await readFile(seedFile, 'utf8');
    const invalid = JSON.parse(contents) as {
      units: Array<{
        lessons: Array<{ sentences: unknown[][] }>;
      }>;
    };
    invalid.units[0].lessons[0].sentences[0] = ['Only English'];

    expect(() => parseTypingSeed(JSON.stringify(invalid))).toThrow(
      '[English, Vietnamese] pair',
    );
  });

  it('rejects duplicate unit positions', async () => {
    const contents = await readFile(seedFile, 'utf8');
    const invalid = JSON.parse(contents) as {
      units: Array<{ position: number }>;
    };
    invalid.units[1].position = invalid.units[0].position;

    expect(() => parseTypingSeed(JSON.stringify(invalid))).toThrow(
      'Unit positions must be unique',
    );
  });
});
