import { INestApplication } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { getConnectionToken, MongooseModule } from '@nestjs/mongoose';
import { Test } from '@nestjs/testing';
import cookieParser from 'cookie-parser';
import { Connection, Types } from 'mongoose';
import request from 'supertest';
import { JwtAuthGuard } from '@/common/guards/jwt-auth.guard';
import { AllExceptionFilter } from '@/common/filters/all-exception.filter';
import { ResponseInterceptor } from '@/common/interceptors/response.interceptor';
import { SessionService } from '@/modules/auth/services/session.service';
import { Course, CourseSchema } from '@/schemas/course.schema';
import { Unit, UnitSchema } from '@/schemas/unit.schema';
import { Lesson, LessonSchema } from '@/schemas/lesson.schema';
import { Sentence, SentenceSchema } from '@/schemas/sentence.schema';
import { LEARNING_CONTENT_REPOSITORY } from './constants/learning-content-repository.token';
import { LearningContentController } from './learning-content.controller';
import { LearningContentService } from './learning-content.service';
import { MongooseLearningContentRepository } from './repositories/learning-content.repository';

const describeMongo = process.env.LEARNING_CONTENT_TEST_URI
  ? describe
  : describe.skip;

describeMongo('learning content HTTP with MongoDB', () => {
  let app: INestApplication;
  const courseId = new Types.ObjectId();
  const draftCourseId = new Types.ObjectId();
  const unitId = new Types.ObjectId();
  const hiddenUnitId = new Types.ObjectId();
  const lessonId = new Types.ObjectId();
  const hiddenLessonId = new Types.ObjectId();
  const hiddenAncestorLessonId = new Types.ObjectId();
  const emptyLessonId = new Types.ObjectId();

  beforeAll(async () => {
    const dbName = `learning_content_test_${new Types.ObjectId().toHexString()}`;
    const module = await Test.createTestingModule({
      imports: [
        MongooseModule.forRoot(process.env.LEARNING_CONTENT_TEST_URI!, {
          dbName,
        }),
        MongooseModule.forFeature([
          { name: Course.name, schema: CourseSchema },
          { name: Unit.name, schema: UnitSchema },
          { name: Lesson.name, schema: LessonSchema },
          { name: Sentence.name, schema: SentenceSchema },
        ]),
      ],
      controllers: [LearningContentController],
      providers: [
        LearningContentService,
        MongooseLearningContentRepository,
        JwtAuthGuard,
        {
          provide: LEARNING_CONTENT_REPOSITORY,
          useExisting: MongooseLearningContentRepository,
        },
        {
          provide: JwtService,
          useValue: {
            verifyAsync: (token: string) =>
              token === 'valid'
                ? Promise.resolve({ sub: 'user', sid: 'session' })
                : Promise.reject(new Error('Invalid token')),
          },
        },
        { provide: ConfigService, useValue: { getOrThrow: () => 'test-only' } },
        { provide: SessionService, useValue: {} },
      ],
    }).compile();
    app = module.createNestApplication();
    app.setGlobalPrefix('api');
    app.use(cookieParser());
    app.useGlobalInterceptors(new ResponseInterceptor());
    app.useGlobalFilters(new AllExceptionFilter());
    await app.init();
    const db = app.get<Connection>(getConnectionToken()).db!;
    await db.collection('courses').insertMany([
      {
        _id: courseId,
        title: 'Course',
        level: 'A1',
        position: 1,
        status: 'published',
      },
      {
        _id: draftCourseId,
        title: 'Draft',
        level: 'A1',
        position: 0,
        status: 'draft',
      },
    ]);
    await db.collection('units').insertMany([
      {
        _id: unitId,
        courseId,
        title: 'Unit',
        position: 0,
        status: 'published',
      },
      {
        _id: hiddenUnitId,
        courseId: draftCourseId,
        title: 'Hidden',
        position: 0,
        status: 'published',
      },
    ]);
    await db.collection('lessons').insertMany([
      {
        _id: lessonId,
        unitId,
        title: 'Lesson',
        position: 0,
        status: 'published',
      },
      {
        _id: hiddenLessonId,
        unitId,
        title: 'Draft',
        position: 1,
        status: 'draft',
      },
      {
        _id: hiddenAncestorLessonId,
        unitId: hiddenUnitId,
        title: 'Hidden',
        position: 0,
        status: 'published',
      },
      {
        _id: emptyLessonId,
        unitId,
        title: 'Empty',
        position: 2,
        status: 'published',
      },
    ]);
    await db.collection('sentences').insertMany([
      { lessonId, textEn: 'Second', translationVi: 'Hai', position: 1 },
      {
        lessonId,
        textEn: 'First',
        translationVi: 'Một',
        chunksEn: ['Fir', 'st'],
        position: 0,
      },
      {
        lessonId: hiddenLessonId,
        textEn: 'Hidden',
        translationVi: 'Ẩn',
        position: 0,
      },
    ]);
  });

  afterAll(async () => {
    if (app) await app.close();
  });

  it('requires authentication for all routes', async () => {
    for (const path of [
      '/courses',
      `/courses/${courseId.toString()}/units`,
      `/units/${unitId.toString()}/lessons`,
      `/lessons/${lessonId.toString()}/sentences`,
    ]) {
      await request(app.getHttpServer()).get(`/api${path}`).expect(401);
    }
    await request(app.getHttpServer())
      .get('/api/courses')
      .set('Cookie', 'access_token=invalid')
      .expect(401);
  });

  it('returns published content ordered and wrapped in data', async () => {
    const get = (path: string) =>
      request(app.getHttpServer())
        .get(`/api${path}`)
        .set('Cookie', 'access_token=valid');
    const courses = await get('/courses').expect(200);
    expect(
      courses.body.data.map((item: { title: string }) => item.title),
    ).toEqual(['Course']);
    const units = await get(`/courses/${courseId.toString()}/units`).expect(
      200,
    );
    expect(
      units.body.data.map((item: { title: string }) => item.title),
    ).toEqual(['Unit']);
    const lessons = await get(`/units/${unitId.toString()}/lessons`).expect(
      200,
    );
    expect(
      lessons.body.data.map((item: { title: string }) => item.title),
    ).toEqual(['Lesson', 'Empty']);
    const sentences = await get(
      `/lessons/${lessonId.toString()}/sentences`,
    ).expect(200);
    expect(
      sentences.body.data.map((item: { textEn: string }) => item.textEn),
    ).toEqual(['First', 'Second']);
    expect(sentences.body.data[0].chunksEn).toEqual(['Fir', 'st']);
    const empty = await get(
      `/lessons/${emptyLessonId.toString()}/sentences`,
    ).expect(200);
    expect(empty.body.data).toEqual([]);
  });

  it('rejects malformed, missing, draft, or hidden ancestor IDs', async () => {
    const get = (path: string) =>
      request(app.getHttpServer())
        .get(`/api${path}`)
        .set('Cookie', 'access_token=valid');
    await get('/courses/not-an-id/units').expect(400);
    await get(`/courses/${new Types.ObjectId().toString()}/units`).expect(404);
    await get(`/courses/${draftCourseId.toString()}/units`).expect(404);
    await get(`/units/${hiddenUnitId.toString()}/lessons`).expect(404);
    await get(`/lessons/${hiddenLessonId.toString()}/sentences`).expect(404);
    await get(`/lessons/${hiddenAncestorLessonId.toString()}/sentences`).expect(
      404,
    );
  });
});
