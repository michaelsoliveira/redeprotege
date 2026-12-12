import { Controller, Delete, Get, HttpCode, Param, Patch, Post, UseGuards } from '@nestjs/common';
import { ContentStatus } from '@prisma/client';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../../auth/guards/roles.guard';
import { EditRoles, PublishRoles } from '../common/base-admin.controller';
import { NewsFeedService } from './news-feed.service';

/** Moderação das manchetes automáticas da tarja. */
@Controller('admin/news-feed')
@UseGuards(JwtAuthGuard, RolesGuard)
export class NewsFeedController {
  constructor(private readonly service: NewsFeedService) {}

  @Get()
  list() {
    return this.service.list();
  }

  @Get('status')
  status() {
    return this.service.status();
  }

  @Post('refresh')
  @HttpCode(200)
  @EditRoles()
  refresh() {
    return this.service.refresh();
  }

  @Patch(':id/publish')
  @PublishRoles()
  publish(@Param('id') id: string) {
    return this.service.setStatus(id, ContentStatus.PUBLISHED);
  }

  @Patch(':id/unpublish')
  @PublishRoles()
  unpublish(@Param('id') id: string) {
    return this.service.setStatus(id, ContentStatus.DRAFT);
  }

  @Delete(':id')
  @PublishRoles()
  remove(@Param('id') id: string) {
    return this.service.remove(id);
  }
}
