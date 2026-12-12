import { Injectable } from '@nestjs/common';
import { Organization, Prisma } from '@prisma/client';
import { PrismaService } from '../../common/prisma/prisma.service';
import { BaseAdminService } from '../common/base-admin.service';

@Injectable()
export class OrganizationsService extends BaseAdminService<
  Organization,
  Prisma.OrganizationCreateInput,
  Prisma.OrganizationUpdateInput
> {
  protected readonly entityLabel = 'Organização';
  protected readonly delegate;

  constructor(private readonly prisma: PrismaService) {
    super();
    this.delegate = this.prisma.organization;
  }
}
