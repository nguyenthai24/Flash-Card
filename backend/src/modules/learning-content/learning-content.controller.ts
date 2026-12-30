import { Controller, Get, Param, UseGuards } from '@nestjs/common';
import { ApiCookieAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from '@/common/guards/jwt-auth.guard';
import { LearningContentService } from './learning-content.service';

@ApiTags('Learning content')
@ApiCookieAuth('access_token')
// @UseGuards(JwtAuthGuard)
@Controller()
export class LearningContentController {
  constructor(private readonly service: LearningContentService) {}

  @Get('courses')
  @ApiOperation({ summary: 'Danh sách khóa học đã xuất bản' })
  async courses() {
    return { data: await this.service.listCourses() };
  }

  @Get('courses/:courseId/units')
  @ApiOperation({ summary: 'Danh sách chương của khóa học' })
  async units(@Param('courseId') courseId: string) {
    return { data: await this.service.listUnits(courseId) };
  }

  @Get('units/:unitId/lessons')
  @ApiOperation({ summary: 'Danh sách bài học của chương' })
  async lessons(@Param('unitId') unitId: string) {
    return { data: await this.service.listLessons(unitId) };
  }

  @Get('lessons/:lessonId/sentences')
  @ApiOperation({ summary: 'Danh sách câu trong bài học' })
  async sentences(@Param('lessonId') lessonId: string) {
    return { data: await this.service.listSentences(lessonId) };
  }
}
