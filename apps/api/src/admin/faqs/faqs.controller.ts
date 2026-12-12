import { Body, Controller, Delete, Get, Param, Patch, Post, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../../auth/guards/roles.guard';
import { CurrentUser, AuthenticatedUser } from '../../auth/decorators/current-user.decorator';
import { EditRoles, PublishRoles } from '../common/base-admin.controller';
import { FaqsService } from './faqs.service';
import { CreateFaqDto } from './dto/create-faq.dto';
import { UpdateFaqDto } from './dto/update-faq.dto';

@Controller('admin/faqs')
@UseGuards(JwtAuthGuard, RolesGuard)
export class FaqsController {
  constructor(private readonly service: FaqsService) {}

  @Get()
  findAll() {
    return this.service.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.service.findOne(id);
  }

  @Post()
  @EditRoles()
  create(@Body() dto: CreateFaqDto, @CurrentUser() user: AuthenticatedUser) {
    return this.service.create(dto, user.sub);
  }

  @Patch(':id')
  @EditRoles()
  update(@Param('id') id: string, @Body() dto: UpdateFaqDto, @CurrentUser() user: AuthenticatedUser) {
    return this.service.update(id, dto, user.sub);
  }

  @Delete(':id')
  @PublishRoles()
  remove(@Param('id') id: string) {
    return this.service.remove(id);
  }

  @Patch(':id/publish')
  @PublishRoles()
  publish(@Param('id') id: string, @CurrentUser() user: AuthenticatedUser) {
    return this.service.publish(id, user.sub);
  }

  @Patch(':id/unpublish')
  @PublishRoles()
  unpublish(@Param('id') id: string, @CurrentUser() user: AuthenticatedUser) {
    return this.service.unpublish(id, user.sub);
  }
}
