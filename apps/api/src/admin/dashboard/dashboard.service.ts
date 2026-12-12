import { Injectable } from '@nestjs/common';
import { ContentStatus } from '@prisma/client';
import { PrismaService } from '../../common/prisma/prisma.service';

type OverviewRow = {
  id: string;
  entityType: string;
  title: string;
  category: string;
  sourceTitle: string | null;
  status: ContentStatus;
  updatedAt: Date;
  updatedByName: string | null;
};

@Injectable()
export class DashboardService {
  constructor(private readonly prisma: PrismaService) {}

  async kpis() {
    const contentCounts = await Promise.all([
      this.prisma.violenceType.count({ where: { status: 'PUBLISHED' } }),
      this.prisma.right.count({ where: { status: 'PUBLISHED' } }),
      this.prisma.faq.count({ where: { status: 'PUBLISHED' } }),
      this.prisma.hotline.count({ where: { status: 'PUBLISHED' } }),
      this.prisma.serviceGuide.count({ where: { status: 'PUBLISHED' } }),
      this.prisma.quizItem.count({ where: { status: 'PUBLISHED' } }),
      this.prisma.organization.count({ where: { status: 'PUBLISHED' } }),
    ]);
    const draftCounts = await Promise.all([
      this.prisma.violenceType.count({ where: { status: 'DRAFT' } }),
      this.prisma.right.count({ where: { status: 'DRAFT' } }),
      this.prisma.faq.count({ where: { status: 'DRAFT' } }),
      this.prisma.hotline.count({ where: { status: 'DRAFT' } }),
      this.prisma.serviceGuide.count({ where: { status: 'DRAFT' } }),
      this.prisma.quizItem.count({ where: { status: 'DRAFT' } }),
      this.prisma.organization.count({ where: { status: 'DRAFT' } }),
    ]);

    const orgsRegistered = await this.prisma.organization.count();

    const [lastSource, lastContent] = await Promise.all([
      this.prisma.source.findFirst({ orderBy: { publishedAt: 'desc' }, where: { publishedAt: { not: null } } }),
      this.prisma.violenceType.findFirst({ orderBy: { updatedAt: 'desc' } }),
    ]);

    const lastLegalUpdateAt = lastSource?.publishedAt ?? lastContent?.updatedAt ?? null;

    return {
      publishedCount: contentCounts.reduce((a, b) => a + b, 0),
      pendingReviewCount: draftCounts.reduce((a, b) => a + b, 0),
      orgsRegistered,
      lastLegalUpdateAt,
    };
  }

  async contentOverview(): Promise<OverviewRow[]> {
    const [violenceTypes, rights, faqs, hotlines, serviceGuides, quizItems, organizations] = await Promise.all([
      this.prisma.violenceType.findMany({ include: { source: true, updatedBy: true } }),
      this.prisma.right.findMany({ include: { source: true, updatedBy: true } }),
      this.prisma.faq.findMany({ include: { source: true, updatedBy: true } }),
      this.prisma.hotline.findMany({ include: { source: true, updatedBy: true } }),
      this.prisma.serviceGuide.findMany({ include: { source: true, updatedBy: true } }),
      this.prisma.quizItem.findMany({ include: { source: true, updatedBy: true } }),
      this.prisma.organization.findMany({ include: { source: true, updatedBy: true } }),
    ]);

    const rows: OverviewRow[] = [
      ...violenceTypes.map((r) => this.toRow(r, 'ViolenceType', 'Tipos de violência', r.name)),
      ...rights.map((r) => this.toRow(r, 'Right', 'Direitos', r.title)),
      ...faqs.map((r) => this.toRow(r, 'Faq', 'Perguntas frequentes', r.question)),
      ...hotlines.map((r) => this.toRow(r, 'Hotline', 'Telefones úteis', r.name)),
      ...serviceGuides.map((r) => this.toRow(r, 'ServiceGuide', 'Serviços', r.title)),
      ...quizItems.map((r) => this.toRow(r, 'QuizItem', 'Situações (quiz)', r.situation)),
      ...organizations.map((r) => this.toRow(r, 'Organization', 'Organizações', r.name)),
    ];

    return rows.sort((a, b) => b.updatedAt.getTime() - a.updatedAt.getTime());
  }

  private toRow(
    record: { id: string; status: ContentStatus; updatedAt: Date; source?: { title: string } | null; updatedBy?: { name: string } | null },
    entityType: string,
    category: string,
    title: string,
  ): OverviewRow {
    return {
      id: record.id,
      entityType,
      category,
      title,
      sourceTitle: record.source?.title ?? null,
      status: record.status,
      updatedAt: record.updatedAt,
      updatedByName: record.updatedBy?.name ?? null,
    };
  }
}
