import { Injectable } from '@nestjs/common';
import { Prisma, ServiceGuide } from '@prisma/client';
import { PrismaService } from '../../common/prisma/prisma.service';
import { BaseAdminService } from '../common/base-admin.service';

@Injectable()
export class ServiceGuidesService extends BaseAdminService<
  ServiceGuide,
  Prisma.ServiceGuideCreateInput,
  Prisma.ServiceGuideUpdateInput
> {
  protected readonly entityLabel = 'Guia de serviço';
  protected readonly delegate;

  constructor(private readonly prisma: PrismaService) {
    super();
    this.delegate = this.prisma.serviceGuide;
  }
}
