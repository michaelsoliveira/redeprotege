import { BadRequestException, NotFoundException } from '@nestjs/common';
import { ContentStatus } from '@prisma/client';

interface ContentDelegate<T, CreateInput, UpdateInput> {
  findMany(args?: unknown): Promise<T[]>;
  findUnique(args: unknown): Promise<T | null>;
  create(args: { data: CreateInput }): Promise<T>;
  update(args: { where: unknown; data: UpdateInput }): Promise<T>;
  delete(args: { where: unknown }): Promise<T>;
}

/**
 * Shared CRUD + publish/unpublish behavior for every content entity
 * (ViolenceType, Right, Faq, Hotline, ServiceGuide, QuizItem, Organization).
 * Each entity's own service only supplies its Prisma delegate + display name;
 * everything else (list, get-or-404, create, update, delete, status transitions) is here.
 */
export abstract class BaseAdminService<T extends { id: string }, CreateInput, UpdateInput> {
  protected abstract readonly delegate: ContentDelegate<T, CreateInput, UpdateInput>;
  protected abstract readonly entityLabel: string;
  protected readonly include: Record<string, unknown> = { source: true };
  /** Conteúdo público precisa de fonte oficial. Só notícias (com fonte em texto) dispensam. */
  protected readonly requiresSource: boolean = true;

  async findAll(): Promise<T[]> {
    return this.delegate.findMany({ include: this.include, orderBy: { orderIndex: 'asc' } });
  }

  async findOne(id: string): Promise<T> {
    const record = await this.delegate.findUnique({ where: { id }, include: this.include });
    if (!record) throw new NotFoundException(`${this.entityLabel} não encontrado(a).`);
    return record;
  }

  async create(data: CreateInput, updatedById: string): Promise<T> {
    return this.delegate.create({ data: { ...data, updatedById } as CreateInput });
  }

  async update(id: string, data: UpdateInput, updatedById: string): Promise<T> {
    const current = await this.findOne(id);
    const { status } = current as { status?: ContentStatus };
    const { sourceId } = data as { sourceId?: string | null };
    if (status === ContentStatus.PUBLISHED && sourceId !== undefined) this.assertSource(sourceId);
    return this.delegate.update({ where: { id }, data: { ...data, updatedById } as UpdateInput });
  }

  async remove(id: string): Promise<T> {
    await this.findOne(id);
    return this.delegate.delete({ where: { id } });
  }

  async publish(id: string, updatedById: string): Promise<T> {
    const { sourceId } = (await this.findOne(id)) as { sourceId?: string | null };
    this.assertSource(sourceId);
    return this.setStatus(id, ContentStatus.PUBLISHED, updatedById);
  }

  async unpublish(id: string, updatedById: string): Promise<T> {
    return this.setStatus(id, ContentStatus.DRAFT, updatedById);
  }

  private assertSource(sourceId?: string | null): void {
    if (this.requiresSource && !sourceId) {
      throw new BadRequestException('Informe a fonte oficial antes de publicar este conteúdo.');
    }
  }

  private async setStatus(id: string, status: ContentStatus, updatedById: string): Promise<T> {
    await this.findOne(id);
    return this.delegate.update({
      where: { id },
      data: { status, updatedById } as unknown as UpdateInput,
    });
  }
}
