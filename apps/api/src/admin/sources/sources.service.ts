import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../common/prisma/prisma.service';
import { CreateSourceDto } from './dto/create-source.dto';
import { UpdateSourceDto } from './dto/update-source.dto';

@Injectable()
export class SourcesService {
  constructor(private readonly prisma: PrismaService) {}

  findAll() {
    return this.prisma.source.findMany({ orderBy: { title: 'asc' } });
  }

  async findOne(id: string) {
    const source = await this.prisma.source.findUnique({ where: { id } });
    if (!source) throw new NotFoundException('Fonte não encontrada.');
    return source;
  }

  create(dto: CreateSourceDto, updatedById: string) {
    return this.prisma.source.create({
      data: { ...dto, publishedAt: dto.publishedAt ? new Date(dto.publishedAt) : undefined, updatedById },
    });
  }

  async update(id: string, dto: UpdateSourceDto, updatedById: string) {
    await this.findOne(id);
    return this.prisma.source.update({
      where: { id },
      data: { ...dto, publishedAt: dto.publishedAt ? new Date(dto.publishedAt) : undefined, updatedById },
    });
  }

  async remove(id: string) {
    await this.findOne(id);
    return this.prisma.source.delete({ where: { id } });
  }
}
