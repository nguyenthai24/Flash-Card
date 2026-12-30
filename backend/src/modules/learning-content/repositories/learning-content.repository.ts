import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Course } from '@/schemas/course.schema';
import { Unit } from '@/schemas/unit.schema';
import { Lesson } from '@/schemas/lesson.schema';
import { Sentence } from '@/schemas/sentence.schema';
import {
  CourseRecord,
  LessonRecord,
  LearningContentRepository,
  SentenceRecord,
  UnitRecord,
} from '../interfaces/learning-content-repository.interface';

@Injectable()
export class MongooseLearningContentRepository implements LearningContentRepository {
  constructor(
    @InjectModel(Course.name) private readonly courses: Model<Course>,
    @InjectModel(Unit.name) private readonly units: Model<Unit>,
    @InjectModel(Lesson.name) private readonly lessons: Model<Lesson>,
    @InjectModel(Sentence.name) private readonly sentences: Model<Sentence>,
  ) {}

  async findCourses(): Promise<CourseRecord[]> {
    const records = await this.courses
      .find({ status: 'published' })
      .sort({ position: 1, _id: 1 })
      .lean()
      .exec();
    return records.map(({ _id, title, level, description, position }) => ({
      id: _id.toString(),
      title,
      level,
      description,
      position,
    }));
  }

  async findCourse(id: string): Promise<CourseRecord | null> {
    const item = await this.courses
      .findOne({ _id: id, status: 'published' })
      .lean()
      .exec();
    return (
      item && {
        id: item._id.toString(),
        title: item.title,
        level: item.level,
        description: item.description,
        position: item.position,
      }
    );
  }

  async findUnits(courseId: string): Promise<UnitRecord[]> {
    const records = await this.units
      .find({ courseId, status: 'published' })
      .sort({ position: 1, _id: 1 })
      .lean()
      .exec();
    return records.map((item) => ({
      id: item._id.toString(),
      courseId: item.courseId.toString(),
      title: item.title,
      description: item.description,
      position: item.position,
    }));
  }

  async findUnit(id: string): Promise<UnitRecord | null> {
    const item = await this.units
      .findOne({ _id: id, status: 'published' })
      .lean()
      .exec();
    return (
      item && {
        id: item._id.toString(),
        courseId: item.courseId.toString(),
        title: item.title,
        description: item.description,
        position: item.position,
      }
    );
  }

  async findLessons(unitId: string): Promise<LessonRecord[]> {
    const records = await this.lessons
      .find({ unitId, status: 'published' })
      .sort({ position: 1, _id: 1 })
      .lean()
      .exec();
    return records.map((item) => ({
      id: item._id.toString(),
      unitId: item.unitId.toString(),
      title: item.title,
      description: item.description,
      position: item.position,
    }));
  }

  async findLesson(id: string): Promise<LessonRecord | null> {
    const item = await this.lessons
      .findOne({ _id: id, status: 'published' })
      .lean()
      .exec();
    return (
      item && {
        id: item._id.toString(),
        unitId: item.unitId.toString(),
        title: item.title,
        description: item.description,
        position: item.position,
      }
    );
  }

  async findSentences(lessonId: string): Promise<SentenceRecord[]> {
    const records = await this.sentences
      .find({ lessonId })
      .sort({ position: 1, _id: 1 })
      .lean()
      .exec();
    return records.map((item) => ({
      id: item._id.toString(),
      lessonId: item.lessonId.toString(),
      textEn: item.textEn,
      translationVi: item.translationVi,
      audioUrl: item.audioUrl,
      chunksEn: item.chunksEn,
      position: item.position,
    }));
  }
}
