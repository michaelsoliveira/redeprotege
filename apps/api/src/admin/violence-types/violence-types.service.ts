import { Injectable } from '@nestjs/common';
import { Prisma, ViolenceType } from '@prisma/client';
import { PrismaService } from '../../common/prisma/prisma.service';
import { BaseAdminService } from '../common/base-admin.service';

@Injectable()
export class ViolenceTypesService extends BaseAdminService<
  ViolenceType,
  Prisma.ViolenceTypeCreateInput,
  Prisma.ViolenceTypeUpdateInput
> {
  protected readonly entityLabel = 'Tipo de violência';
  protected readonly delegate;

  constructor(private readonly prisma: PrismaService) {
    super();
    this.delegate = this.prisma.violenceType;
  }
}
