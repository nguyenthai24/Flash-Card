import { model, Types } from 'mongoose';
import { Course, CourseSchema } from './course.schema';
import { Unit, UnitSchema } from './unit.schema';
import { Lesson, LessonSchema } from './lesson.schema';
import { Sentence, SentenceSchema } from './sentence.schema';
import {
  UserLessonProgress,
  UserLessonProgressSchema,
} from './user-lesson-progress.schema';

describe('sentence learning schemas', () => {
  const CourseModel = model(Course.name, CourseSchema);
  const UnitModel = model(Unit.name, UnitSchema);
  const LessonModel = model(Lesson.name, LessonSchema);
  const SentenceModel = model(Sentence.name, SentenceSchema);
  const ProgressModel = model(
    UserLessonProgress.name,
    UserLessonProgressSchema,
  );
  const courseId = new Types.ObjectId();
  const unitId = new Types.ObjectId();
  const lessonId = new Types.ObjectId();
  const userId = new Types.ObjectId();

  it('validates course level and numeric order, defaulting to draft', async () => {
    const course = new CourseModel({
      title: '  Beginner  ',
      level: 'A1',
      position: 0,
    });
    await expect(course.validate()).resolves.toBeUndefined();
    expect(course.title).toBe('Beginner');
    expect(course.status).toBe('draft');
    await expect(
      new CourseModel({ title: ' ', level: 'Z1', position: -1 }).validate(),
    ).rejects.toThrow();
    await expect(
      new CourseModel({ title: 'X', level: 'A1', position: 1.5 }).validate(),
    ).rejects.toThrow();
  });

  it('requires a course for a unit and a unit for a lesson', async () => {
    const unit = new UnitModel({ courseId, title: 'Greetings', position: 0 });
    const lesson = new LessonModel({
      unitId,
      title: 'Introductions',
      position: 1,
    });
    await expect(unit.validate()).resolves.toBeUndefined();
    await expect(lesson.validate()).resolves.toBeUndefined();
    expect(unit.status).toBe('draft');
    expect(lesson.status).toBe('draft');
    await expect(
      new UnitModel({ title: 'X', position: 0 }).validate(),
    ).rejects.toThrow();
    await expect(
      new LessonModel({ title: 'X', position: 0 }).validate(),
    ).rejects.toThrow();
    await expect(
      new LessonModel({
        unitId,
        title: 'X',
        position: 0,
        status: 'invalid',
      }).validate(),
    ).rejects.toThrow();
  });

  it('requires an English sentence and Vietnamese translation', async () => {
    await expect(
      new SentenceModel({
        lessonId,
        textEn: 'Hello!',
        translationVi: 'Xin chào!',
        position: 0,
      }).validate(),
    ).resolves.toBeUndefined();
    await expect(
      new SentenceModel({
        lessonId,
        textEn: '  ',
        translationVi: 'Xin chào!',
        position: 0,
      }).validate(),
    ).rejects.toThrow();
    await expect(
      new SentenceModel({ lessonId, textEn: 'Hello', position: 0 }).validate(),
    ).rejects.toThrow();
  });

  it('validates difficulty and defaults progress to in progress', async () => {
    const progress = new ProgressModel({
      userId,
      lessonId,
      difficulty: 'basic',
    });
    await expect(progress.validate()).resolves.toBeUndefined();
    expect(progress.status).toBe('in_progress');
    await expect(
      new ProgressModel({ userId, lessonId, difficulty: 'unknown' }).validate(),
    ).rejects.toThrow();
    await expect(
      new ProgressModel({ lessonId, difficulty: 'basic' }).validate(),
    ).rejects.toThrow();
  });

  it('declares relationship refs and indexes', () => {
    expect(UnitSchema.path('courseId').instance).toBe('ObjectId');
    expect(LessonSchema.path('unitId').instance).toBe('ObjectId');
    expect(SentenceSchema.path('lessonId').instance).toBe('ObjectId');
    expect(UserLessonProgressSchema.path('userId').instance).toBe('ObjectId');
    expect(UserLessonProgressSchema.path('lessonId').instance).toBe('ObjectId');
    expect(UserLessonProgressSchema.path('lastSentenceId').instance).toBe(
      'ObjectId',
    );
    expect(UnitSchema.path('courseId').options.ref).toBe(Course.name);
    expect(LessonSchema.path('unitId').options.ref).toBe(Unit.name);
    expect(SentenceSchema.path('lessonId').options.ref).toBe(Lesson.name);
    expect(UserLessonProgressSchema.path('lastSentenceId').options.ref).toBe(
      Sentence.name,
    );
    expect(UserLessonProgressSchema.indexes()).toEqual(
      expect.arrayContaining([
        [
          { userId: 1, lessonId: 1, difficulty: 1 },
          expect.objectContaining({ unique: true }),
        ],
      ]),
    );
    expect(SentenceSchema.indexes()).toEqual(
      expect.arrayContaining([
        [{ lessonId: 1, position: 1 }, expect.any(Object)],
      ]),
    );
  });
});
