import { Injectable } from '@nestjs/common';
import { ContentStatus, NewsArticle, Prisma } from '@prisma/client';
import { PrismaService } from '../../common/prisma/prisma.service';
import { BaseAdminService } from '../common/base-admin.service';

export function slugify(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80)
    .replace(/-+$/g, '');
}

@Injectable()
export class NewsService extends BaseAdminService<
  NewsArticle,
  Prisma.NewsArticleUncheckedCreateInput,
  Prisma.NewsArticleUncheckedUpdateInput
> {
  protected readonly entityLabel = 'Notícia';
  protected readonly delegate;
  // Nunca inclui `coverImage`: a relação traz os bytes da imagem.
  protected readonly include = {};
  protected readonly requiresSource = false;

  constructor(private readonly prisma: PrismaService) {
    super();
    this.delegate = this.prisma.newsArticle;
  }

  override findAll(): Promise<NewsArticle[]> {
    return this.prisma.newsArticle.findMany({ orderBy: [{ publishedAt: { sort: 'desc', nulls: 'first' } }, { createdAt: 'desc' }] });
  }

  /** O slug é opcional no DTO: quando omitido, é gerado a partir do título (e desduplicado). */
  override async create(
    data: Omit<Prisma.NewsArticleUncheckedCreateInput, 'slug'> & { slug?: string },
    updatedById: string,
  ): Promise<NewsArticle> {
    const slug = await this.uniqueSlug(data.slug || slugify(data.title));
    return super.create({ ...data, slug }, updatedById);
  }

  /** Publicar define a data de publicação na primeira vez (republicar mantém a original). */
  override async publish(id: string, updatedById: string): Promise<NewsArticle> {
    const current = await this.findOne(id);
    return this.prisma.newsArticle.update({
      where: { id },
      data: { status: ContentStatus.PUBLISHED, publishedAt: current.publishedAt ?? new Date(), updatedById },
    });
  }

  private async uniqueSlug(base: string): Promise<string> {
    const root = base || 'noticia';
    let candidate = root;
    for (let i = 2; await this.prisma.newsArticle.findUnique({ where: { slug: candidate }, select: { id: true } }); i++) {
      candidate = `${root}-${i}`;
    }
    return candidate;
  }
}
