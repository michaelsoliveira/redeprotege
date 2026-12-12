import { Injectable } from '@nestjs/common';
import { Prisma, QuizItem } from '@prisma/client';
import { PrismaService } from '../../common/prisma/prisma.service';
import { BaseAdminService } from '../common/base-admin.service';

@Injectable()
export class QuizItemsService extends BaseAdminService<QuizItem, Prisma.QuizItemCreateInput, Prisma.QuizItemUpdateInput> {
  protected readonly entityLabel = 'Situação do quiz';
  protected readonly delegate;
  protected readonly include = { source: true, violenceType: true };

  constructor(private readonly prisma: PrismaService) {
    super();
    this.delegate = this.prisma.quizItem;
  }
}
