import { Module } from '@nestjs/common';
import { APP_GUARD, APP_INTERCEPTOR } from '@nestjs/core';
import { ThrottlerGuard, ThrottlerModule } from '@nestjs/throttler';
import { PrismaModule } from './common/prisma/prisma.module';
import { AuditLogInterceptor } from './common/interceptors/audit-log.interceptor';
import { AuthModule } from './auth/auth.module';
import { PublicModule } from './public/public.module';
import { ViolenceTypesModule } from './admin/violence-types/violence-types.module';
import { RightsModule } from './admin/rights/rights.module';
import { FaqsModule } from './admin/faqs/faqs.module';
import { HotlinesModule } from './admin/hotlines/hotlines.module';
import { ServiceGuidesModule } from './admin/service-guides/service-guides.module';
import { QuizItemsModule } from './admin/quiz-items/quiz-items.module';
import { OrganizationsModule } from './admin/organizations/organizations.module';
import { SourcesModule } from './admin/sources/sources.module';
import { DashboardModule } from './admin/dashboard/dashboard.module';
import { MediaModule } from './admin/media/media.module';
import { NewsModule } from './admin/news/news.module';
import { NewsFeedModule } from './admin/news-feed/news-feed.module';

@Module({
  imports: [
    // Limite padrão para toda a API. Precisa ser generoso: todo o tráfego chega
    // pelo BFF do Next, então todos os usuários compartilham o mesmo IP, e uma
    // única tela do admin faz várias requisições. O login tem seu próprio
    // limite estrito via @Throttle em auth.controller.ts.
    ThrottlerModule.forRoot([
      {
        ttl: Number(process.env.THROTTLE_TTL ?? 60_000),
        limit: Number(process.env.THROTTLE_LIMIT ?? 300),
      },
    ]),
    PrismaModule,
    AuthModule,
    PublicModule,
    ViolenceTypesModule,
    RightsModule,
    FaqsModule,
    HotlinesModule,
    ServiceGuidesModule,
    QuizItemsModule,
    OrganizationsModule,
    SourcesModule,
    DashboardModule,
    MediaModule,
    NewsModule,
    NewsFeedModule,
  ],
  providers: [
    { provide: APP_GUARD, useClass: ThrottlerGuard },
    { provide: APP_INTERCEPTOR, useClass: AuditLogInterceptor },
  ],
})
export class AppModule {}
