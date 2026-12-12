import { Body, Controller, Delete, Get, Param, Patch, Post, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../../auth/guards/roles.guard';
import { CurrentUser, AuthenticatedUser } from '../../auth/decorators/current-user.decorator';
import { EditRoles, PublishRoles } from '../common/base-admin.controller';
import { SourcesService } from './sources.service';
import { CreateSourceDto } from './dto/create-source.dto';
import { UpdateSourceDto } from './dto/update-source.dto';

@Controller('admin/sources')
@UseGuards(JwtAuthGuard, RolesGuard)
export class SourcesController {
  constructor(private readonly service: SourcesService) {}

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
  create(@Body() dto: CreateSourceDto, @CurrentUser() user: AuthenticatedUser) {
    return this.service.create(dto, user.sub);
  }

  @Patch(':id')
  @EditRoles()
  update(@Param('id') id: string, @Body() dto: UpdateSourceDto, @CurrentUser() user: AuthenticatedUser) {
    return this.service.update(id, dto, user.sub);
  }

  @Delete(':id')
  @PublishRoles()
  remove(@Param('id') id: string) {
    return this.service.remove(id);
  }
}
