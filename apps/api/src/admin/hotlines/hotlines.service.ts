import { Injectable } from '@nestjs/common';
import { Hotline, Prisma } from '@prisma/client';
import { PrismaService } from '../../common/prisma/prisma.service';
import { BaseAdminService } from '../common/base-admin.service';

@Injectable()
export class HotlinesService extends BaseAdminService<Hotline, Prisma.HotlineCreateInput, Prisma.HotlineUpdateInput> {
  protected readonly entityLabel = 'Telefone útil';
  protected readonly delegate;

  constructor(private readonly prisma: PrismaService) {
    super();
    this.delegate = this.prisma.hotline;
  }
}
