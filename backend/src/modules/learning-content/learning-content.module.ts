import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { AuthModule } from '../auth/auth.module';
import { Course, CourseSchema } from '@/schemas/course.schema';
import { Unit, UnitSchema } from '@/schemas/unit.schema';
import { Lesson, LessonSchema } from '@/schemas/lesson.schema';
import { Sentence, SentenceSchema } from '@/schemas/sentence.schema';
import { LEARNING_CONTENT_REPOSITORY } from './constants/learning-content-repository.token';
import { LearningContentController } from './learning-content.controller';
import { LearningContentService } from './learning-content.service';
import { MongooseLearningContentRepository } from './repositories/learning-content.repository';

@Module({
  imports: [
    AuthModule,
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
    {
      provide: LEARNING_CONTENT_REPOSITORY,
      useExisting: MongooseLearningContentRepository,
    },
  ],
})
export class LearningContentModule {}
