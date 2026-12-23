import { BadRequestException, NotFoundException } from '@nestjs/common';
import { LearningContentService } from './learning-content.service';
import { LearningContentRepository } from './interfaces/learning-content-repository.interface';

describe('LearningContentService', () => {
  const id = '65aa00000000000000000001';
  let repo: jest.Mocked<LearningContentRepository>;
  let service: LearningContentService;

  beforeEach(() => {
    repo = {
      findCourses: jest.fn(),
      findCourse: jest.fn(),
      findUnits: jest.fn(),
      findUnit: jest.fn(),
      findLessons: jest.fn(),
      findLesson: jest.fn(),
      findSentences: jest.fn(),
    };
    service = new LearningContentService(repo);
  });

  it('rejects invalid IDs before querying', async () => {
    await expect(service.listUnits('bad')).rejects.toBeInstanceOf(
      BadRequestException,
    );
    await expect(service.listLessons('bad')).rejects.toBeInstanceOf(
      BadRequestException,
    );
    await expect(service.listSentences('bad')).rejects.toBeInstanceOf(
      BadRequestException,
    );
    expect(repo.findCourse.mock.calls).toHaveLength(0);
    expect(repo.findUnit.mock.calls).toHaveLength(0);
    expect(repo.findLesson.mock.calls).toHaveLength(0);
  });

  it('rejects unavailable parents before listing children', async () => {
    repo.findCourse.mockResolvedValue(null);
    await expect(service.listUnits(id)).rejects.toBeInstanceOf(
      NotFoundException,
    );
    repo.findUnit.mockResolvedValue({
      id,
      courseId: id,
      title: 'Unit',
      position: 0,
    });
    await expect(service.listLessons(id)).rejects.toBeInstanceOf(
      NotFoundException,
    );
    repo.findLesson.mockResolvedValue({
      id,
      unitId: id,
      title: 'Lesson',
      position: 0,
    });
    await expect(service.listSentences(id)).rejects.toBeInstanceOf(
      NotFoundException,
    );
    expect(repo.findUnits.mock.calls).toHaveLength(0);
    expect(repo.findLessons.mock.calls).toHaveLength(0);
    expect(repo.findSentences.mock.calls).toHaveLength(0);
  });

  it('returns an empty list when a published parent has no children', async () => {
    repo.findCourse.mockResolvedValue({
      id,
      title: 'Course',
      level: 'A1',
      position: 0,
    });
    repo.findUnits.mockResolvedValue([]);
    await expect(service.listUnits(id)).resolves.toEqual([]);
  });
});
