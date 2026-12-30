export interface CourseRecord {
  id: string;
  title: string;
  level: string;
  description?: string;
  position: number;
}

export interface UnitRecord {
  id: string;
  courseId: string;
  title: string;
  description?: string;
  position: number;
}

export interface LessonRecord {
  id: string;
  unitId: string;
  title: string;
  description?: string;
  position: number;
}

export interface SentenceRecord {
  id: string;
  lessonId: string;
  textEn: string;
  translationVi: string;
  audioUrl?: string;
  chunksEn?: string[];
  position: number;
}

export interface LearningContentRepository {
  findCourses(): Promise<CourseRecord[]>;
  findCourse(id: string): Promise<CourseRecord | null>;
  findUnits(courseId: string): Promise<UnitRecord[]>;
  findUnit(id: string): Promise<UnitRecord | null>;
  findLessons(unitId: string): Promise<LessonRecord[]>;
  findLesson(id: string): Promise<LessonRecord | null>;
  findSentences(lessonId: string): Promise<SentenceRecord[]>;
}
