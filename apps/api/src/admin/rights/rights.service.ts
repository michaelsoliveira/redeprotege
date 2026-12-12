import { Injectable } from '@nestjs/common';
import { Prisma, Right } from '@prisma/client';
import { PrismaService } from '../../common/prisma/prisma.service';
import { BaseAdminService } from '../common/base-admin.service';

@Injectable()
export class RightsService extends BaseAdminService<Right, Prisma.RightCreateInput, Prisma.RightUpdateInput> {
  protected readonly entityLabel = 'Direito';
  protected readonly delegate;

  constructor(private readonly prisma: PrismaService) {
    super();
    this.delegate = this.prisma.right;
  }
}
