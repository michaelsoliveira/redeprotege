import { Body, Controller, Delete, Get, Param, Patch, Post, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../../auth/guards/roles.guard';
import { CurrentUser, AuthenticatedUser } from '../../auth/decorators/current-user.decorator';
import { EditRoles, PublishRoles } from '../common/base-admin.controller';
import { ServiceGuidesService } from './service-guides.service';
import { CreateServiceGuideDto } from './dto/create-service-guide.dto';
import { UpdateServiceGuideDto } from './dto/update-service-guide.dto';

@Controller('admin/service-guides')
@UseGuards(JwtAuthGuard, RolesGuard)
export class ServiceGuidesController {
  constructor(private readonly service: ServiceGuidesService) {}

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
  create(@Body() dto: CreateServiceGuideDto, @CurrentUser() user: AuthenticatedUser) {
    return this.service.create(dto, user.sub);
  }

  @Patch(':id')
  @EditRoles()
  update(@Param('id') id: string, @Body() dto: UpdateServiceGuideDto, @CurrentUser() user: AuthenticatedUser) {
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
