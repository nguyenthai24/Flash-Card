import {
  BadRequestException,
  Inject,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { LEARNING_CONTENT_REPOSITORY } from './constants/learning-content-repository.token';
import type { LearningContentRepository } from './interfaces/learning-content-repository.interface';

@Injectable()
export class LearningContentService {
  constructor(
    @Inject(LEARNING_CONTENT_REPOSITORY)
    private readonly repository: LearningContentRepository,
  ) {}

  listCourses() {
    return this.repository.findCourses();
  }

  async listUnits(courseId: string) {
    this.validateId(courseId);
    await this.requireCourse(courseId);
    return this.repository.findUnits(courseId);
  }

  async listLessons(unitId: string) {
    this.validateId(unitId);
    await this.requireUnit(unitId);
    return this.repository.findLessons(unitId);
  }

  async listSentences(lessonId: string) {
    this.validateId(lessonId);
    const lesson = await this.repository.findLesson(lessonId);
    if (!lesson) throw new NotFoundException('Bài học không tồn tại.');
    await this.requireUnit(lesson.unitId);
    return this.repository.findSentences(lessonId);
  }

  private validateId(id: string) {
    if (!/^[a-f\d]{24}$/i.test(id)) {
      throw new BadRequestException('ID không hợp lệ.');
    }
  }

  private async requireCourse(id: string) {
    if (!(await this.repository.findCourse(id))) {
      throw new NotFoundException('Khóa học không tồn tại.');
    }
  }

  private async requireUnit(id: string) {
    const unit = await this.repository.findUnit(id);
    if (!unit) throw new NotFoundException('Chương không tồn tại.');
    await this.requireCourse(unit.courseId);
  }
}
