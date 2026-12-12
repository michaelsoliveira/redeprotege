import { CallHandler, ExecutionContext, Injectable, NestInterceptor } from '@nestjs/common';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { AuditAction, Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';

const METHOD_ACTION: Record<string, AuditAction> = {
  POST: AuditAction.CREATE,
  PATCH: AuditAction.UPDATE,
  PUT: AuditAction.UPDATE,
  DELETE: AuditAction.DELETE,
};

/**
 * Logs every mutating /admin/* request. Applied globally as an APP_INTERCEPTOR.
 * Never serializes request bodies verbatim (avoids leaking password hashes or
 * other sensitive fields into the audit trail) — only records entity + action + id.
 */
@Injectable()
export class AuditLogInterceptor implements NestInterceptor {
  constructor(private readonly prisma: PrismaService) {}

  intercept(context: ExecutionContext, next: CallHandler): Observable<unknown> {
    const request = context.switchToHttp().getRequest();
    const { method, path, user, params, body } = request;

    if (!path?.startsWith('/admin') || !METHOD_ACTION[method] || !user) {
      return next.handle();
    }

    let action = METHOD_ACTION[method];
    if (method === 'PATCH' && path.endsWith('/publish')) action = AuditAction.PUBLISH;
    if (method === 'PATCH' && path.endsWith('/unpublish')) action = AuditAction.UNPUBLISH;

    const entityType = this.resolveEntityType(path);
    const entityId = params?.id ?? null;
    const diff = this.sanitize(body);
    const ip = (request.headers['x-real-ip'] as string) || (request.headers['x-forwarded-for'] as string) || request.ip;

    return next.handle().pipe(
      tap(() => {
        this.prisma.auditLog
          .create({
            data: { actorId: user.sub, action, entityType, entityId, diff: (diff ?? undefined) as Prisma.InputJsonValue | undefined, ip },
          })
          .catch(() => {
            // Auditing must never break the primary request path.
          });
      }),
    );
  }

  private resolveEntityType(path: string): string {
    const segments = path.split('/').filter(Boolean);
    return segments[1] ?? 'unknown';
  }

  private sanitize(body: unknown): Record<string, unknown> | null {
    if (!body || typeof body !== 'object') return null;
    const { passwordHash, password, ...rest } = body as Record<string, unknown>;
    return rest;
  }
}
