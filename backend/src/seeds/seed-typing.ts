import 'reflect-metadata';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import mongoose, { Connection, HydratedDocument, Model, Types } from 'mongoose';
import { Course, CourseSchema } from '../schemas/course.schema';
import { Lesson, LessonSchema } from '../schemas/lesson.schema';
import { Sentence, SentenceSchema } from '../schemas/sentence.schema';
import type { VocabularyLevel } from '../schemas/vocabulary-collection.schema';
import { Unit, UnitSchema } from '../schemas/unit.schema';

interface SeedCourse {
  title: string;
  level: VocabularyLevel;
  description: string;
  position: number;
  status: 'draft' | 'published';
}

interface SeedUnit {
  title: string;
  description: string;
  position: number;
  status: 'draft' | 'published';
  lessons: SeedLesson[];
}

interface SeedSentence {
  textEn: string;
  translationVi: string;
  chunksEn: string[];
  position: number;
}

interface SeedLesson {
  title: string;
  description: string;
  position: number;
  status: 'draft' | 'published';
  sentences: SeedSentence[];
}

interface TypingSeedData {
  version: 2;
  course: SeedCourse;
  units: SeedUnit[];
}

interface SeedCounts {
  coursesCreated: number;
  unitsCreated: number;
  lessonsCreated: number;
  sentencesCreated: number;
  sentencesUpdated: number;
  existing: number;
}

const SEED_FILE = join(__dirname, 'data', 'typing-a1.txt');

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isPublishedSeedNode(value: unknown): value is Record<
  string,
  unknown
> & {
  title: string;
  description: string;
  position: number;
  status: 'published';
} {
  return (
    isRecord(value) &&
    typeof value.title === 'string' &&
    !!value.title.trim() &&
    value.title.length <= 150 &&
    typeof value.description === 'string' &&
    value.description.length <= 1000 &&
    typeof value.position === 'number' &&
    Number.isInteger(value.position) &&
    value.position >= 0 &&
    value.status === 'published'
  );
}

function isSeedCourse(value: unknown): value is SeedCourse {
  return isPublishedSeedNode(value) && value.level === 'A1';
}

function parseSentences(value: unknown, lessonTitle: string): SeedSentence[] {
  if (!Array.isArray(value) || value.length !== 10) {
    throw new Error(
      `Lesson "${lessonTitle}" must contain exactly 10 sentences.`,
    );
  }

  return value.map((entry: unknown, index: number) => {
    if (
      !Array.isArray(entry) ||
      entry.length !== 2 ||
      typeof entry[0] !== 'string' ||
      !entry[0].trim() ||
      entry[0].length > 2000 ||
      typeof entry[1] !== 'string' ||
      !entry[1].trim() ||
      entry[1].length > 2000 ||
      entry[0] !== entry[0].trim() ||
      /\s{2,}/.test(entry[0])
    ) {
      throw new Error(
        `Sentence ${index + 1} in "${lessonTitle}" must be a [English, Vietnamese] pair.`,
      );
    }

    const words = entry[0].split(' ');
    const chunkSize = words.length > 6 ? 3 : 2;
    const chunksEn: string[] = [];
    for (let word = 0; word < words.length; word += chunkSize) {
      chunksEn.push(words.slice(word, word + chunkSize).join(' '));
    }

    return {
      textEn: entry[0],
      translationVi: entry[1],
      chunksEn,
      position: index,
    };
  });
}

function isUniquePositions(nodes: Array<{ position: number }>): boolean {
  return new Set(nodes.map(({ position }) => position)).size === nodes.length;
}

export function parseTypingSeed(contents: string): TypingSeedData {
  let data: unknown;
  try {
    data = JSON.parse(contents);
  } catch (error) {
    throw new Error(
      `Seed file is not valid JSON: ${error instanceof Error ? error.message : error}`,
    );
  }

  if (!isRecord(data)) {
    throw new Error('Seed file must contain a JSON object.');
  }

  const seed = data;
  if (
    !isSeedCourse(seed.course) ||
    seed.version !== 2 ||
    !Array.isArray(seed.units) ||
    seed.units.length !== 12
  ) {
    throw new Error(
      'Seed file must contain version 2, one A1 course, and exactly 12 units.',
    );
  }

  const units = seed.units.map(
    (value: unknown, unitIndex: number): SeedUnit => {
      if (!isPublishedSeedNode(value) || !Array.isArray(value.lessons)) {
        throw new Error(`Unit at index ${unitIndex} is invalid.`);
      }

      const lessons = value.lessons.map(
        (lessonValue: unknown, lessonIndex: number): SeedLesson => {
          if (
            !isRecord(lessonValue) ||
            !isPublishedSeedNode(lessonValue) ||
            !Array.isArray(lessonValue.sentences)
          ) {
            throw new Error(
              `Lesson at index ${lessonIndex} in "${value.title}" is invalid.`,
            );
          }
          return {
            title: lessonValue.title,
            description: lessonValue.description,
            position: lessonValue.position,
            status: 'published',
            sentences: parseSentences(lessonValue.sentences, lessonValue.title),
          };
        },
      );

      if (lessons.length !== 3 || !isUniquePositions(lessons)) {
        throw new Error(
          `Unit "${value.title}" must contain 3 lessons with unique positions.`,
        );
      }

      return {
        title: value.title,
        description: value.description,
        position: value.position,
        status: 'published',
        lessons,
      };
    },
  );

  if (!isUniquePositions(units)) {
    throw new Error('Unit positions must be unique.');
  }

  return { version: 2, course: seed.course, units };
}

async function findOrCreateCourse(
  courses: Model<Course>,
  seed: SeedCourse,
  counts: SeedCounts,
): Promise<HydratedDocument<Course>> {
  const candidates = await courses.find({ level: seed.level }).exec();
  const exact = candidates.filter((course) => course.title === seed.title);
  if (exact.length > 1) {
    throw new Error(`More than one course matches "${seed.title}".`);
  }

  if (exact.length === 1) {
    if (exact[0].status !== 'published') {
      throw new Error(
        `Course "${seed.title}" exists but is not published; publish it manually before seeding.`,
      );
    }
    counts.existing++;
    return exact[0];
  }

  const publishedCourses = candidates.filter(
    (course) => course.status === 'published',
  );
  if (publishedCourses.length === 1) {
    counts.existing++;
    return publishedCourses[0];
  }
  if (publishedCourses.length > 1) {
    throw new Error(
      `Multiple published ${seed.level} courses exist. Resolve which course should contain this unit before seeding.`,
    );
  }
  if (candidates.length > 0) {
    throw new Error(
      `An unpublished ${seed.level} course already exists. Publish or resolve it manually before seeding.`,
    );
  }

  const course = await courses.create(seed);
  counts.coursesCreated++;
  return course;
}

async function findOrCreateUnit(
  units: Model<Unit>,
  courseId: Types.ObjectId,
  seed: SeedUnit,
  counts: SeedCounts,
): Promise<HydratedDocument<Unit>> {
  const matches = await units.find({ courseId, title: seed.title }).exec();
  if (matches.length > 1) {
    throw new Error(`More than one unit matches "${seed.title}".`);
  }
  if (matches.length === 1) {
    if (matches[0].status !== 'published') {
      throw new Error(
        `Unit "${seed.title}" exists but is not published; publish it manually before seeding.`,
      );
    }
    counts.existing++;
    return matches[0];
  }

  const unit = await units.create({
    title: seed.title,
    description: seed.description,
    position: seed.position,
    status: seed.status,
    courseId,
  });
  counts.unitsCreated++;
  return unit;
}

async function findOrCreateLesson(
  lessons: Model<Lesson>,
  unitId: Types.ObjectId,
  seed: SeedLesson,
  counts: SeedCounts,
): Promise<HydratedDocument<Lesson>> {
  const matches = await lessons.find({ unitId, title: seed.title }).exec();
  if (matches.length > 1) {
    throw new Error(`More than one lesson matches "${seed.title}".`);
  }
  if (matches.length === 1) {
    if (matches[0].status !== 'published') {
      throw new Error(
        `Lesson "${seed.title}" exists but is not published; publish it manually before seeding.`,
      );
    }
    counts.existing++;
    return matches[0];
  }

  const lesson = await lessons.create({
    title: seed.title,
    description: seed.description,
    position: seed.position,
    status: seed.status,
    unitId,
  });
  counts.lessonsCreated++;
  return lesson;
}

async function seedSentences(
  sentences: Model<Sentence>,
  lessonId: Types.ObjectId,
  seedSentences: SeedSentence[],
  counts: SeedCounts,
) {
  for (const seed of seedSentences) {
    const matches = await sentences
      .find({ lessonId, position: seed.position })
      .exec();
    if (matches.length > 1) {
      throw new Error(
        `More than one sentence exists at position ${seed.position}.`,
      );
    }

    if (matches.length === 0) {
      await sentences.create({ ...seed, lessonId });
      counts.sentencesCreated++;
      continue;
    }

    const [existing] = matches;
    if (
      existing.textEn !== seed.textEn ||
      existing.translationVi !== seed.translationVi
    ) {
      throw new Error(
        `Sentence position ${seed.position} already contains different content. No existing sentence was overwritten.`,
      );
    }

    if (
      existing.chunksEn &&
      JSON.stringify(existing.chunksEn) !== JSON.stringify(seed.chunksEn)
    ) {
      throw new Error(
        `Sentence "${seed.textEn}" has different existing chunks. No existing sentence was overwritten.`,
      );
    }

    if (!existing.chunksEn) {
      existing.chunksEn = seed.chunksEn;
      await existing.save();
      counts.sentencesUpdated++;
    } else {
      counts.existing++;
    }
  }
}

export async function seedTyping(
  connection: Connection,
  seed: TypingSeedData,
): Promise<SeedCounts> {
  if (!connection.db) throw new Error('MongoDB is not connected.');

  const counts: SeedCounts = {
    coursesCreated: 0,
    unitsCreated: 0,
    lessonsCreated: 0,
    sentencesCreated: 0,
    sentencesUpdated: 0,
    existing: 0,
  };

  const courses = connection.model(Course.name, CourseSchema);
  const units = connection.model(Unit.name, UnitSchema);
  const lessons = connection.model(Lesson.name, LessonSchema);
  const sentences = connection.model(Sentence.name, SentenceSchema);

  const course = await findOrCreateCourse(courses, seed.course, counts);
  for (const unitSeed of seed.units) {
    const unit = await findOrCreateUnit(units, course._id, unitSeed, counts);
    for (const lessonSeed of unitSeed.lessons) {
      const lesson = await findOrCreateLesson(
        lessons,
        unit._id,
        lessonSeed,
        counts,
      );
      await seedSentences(sentences, lesson._id, lessonSeed.sentences, counts);
    }
  }

  return counts;
}

async function main() {
  if (process.argv.length !== 2) {
    throw new Error('Usage: npm run seed:typing');
  }
  if (process.env.NODE_ENV === 'production') {
    throw new Error('Refusing to seed typing content in production.');
  }

  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error(
      'MONGODB_URI must be set explicitly; use a development or test database.',
    );
  }

  const contents = await readFile(SEED_FILE, 'utf8');
  const seed = parseTypingSeed(contents);
  await mongoose.connect(uri, {
    autoIndex: false,
    autoCreate: false,
    serverSelectionTimeoutMS: 5000,
  });

  try {
    const counts = await seedTyping(mongoose.connection, seed);
    console.log(
      [
        'Typing A1 seed complete.',
        `Courses created: ${counts.coursesCreated}`,
        `Units created: ${counts.unitsCreated}`,
        `Lessons created: ${counts.lessonsCreated}`,
        `Sentences created: ${counts.sentencesCreated}`,
        `Sentences updated with chunks: ${counts.sentencesUpdated}`,
        `Already present: ${counts.existing}`,
      ].join('\n'),
    );
  } finally {
    await mongoose.disconnect();
  }
}

if (require.main === module) {
  main().catch((error: unknown) => {
    console.error(
      'Typing seed failed:',
      error instanceof Error ? error.message : error,
    );
    process.exitCode = 1;
  });
}
