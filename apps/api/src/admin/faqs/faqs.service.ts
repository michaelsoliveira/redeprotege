import { Injectable } from '@nestjs/common';
import { Faq, Prisma } from '@prisma/client';
import { PrismaService } from '../../common/prisma/prisma.service';
import { BaseAdminService } from '../common/base-admin.service';

@Injectable()
export class FaqsService extends BaseAdminService<Faq, Prisma.FaqCreateInput, Prisma.FaqUpdateInput> {
  protected readonly entityLabel = 'Pergunta frequente';
  protected readonly delegate;

  constructor(private readonly prisma: PrismaService) {
    super();
    this.delegate = this.prisma.faq;
  }
}
