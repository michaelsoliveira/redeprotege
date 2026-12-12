import { Controller, Get, Header, Param, ParseIntPipe, DefaultValuePipe, Query, StreamableFile } from '@nestjs/common';
import { PublicService } from './public.service';

/**
 * Read-only, unauthenticated. Every query is filtered to status=PUBLISHED at the
 * service layer — nothing here ever exposes drafts. This controller is only ever
 * reached via the internal Docker network from apps/web's server-side BFF calls;
 * it is never routed to by Traefik.
 */
@Controller('public')
export class PublicController {
  constructor(private readonly service: PublicService) {}

  @Get('violence-types')
  violenceTypes() {
    return this.service.violenceTypes();
  }

  @Get('rights')
  rights() {
    return this.service.rights();
  }

  @Get('faq')
  faq() {
    return this.service.faq();
  }

  @Get('hotlines')
  hotlines() {
    return this.service.hotlines();
  }

  @Get('service-guides')
  serviceGuides() {
    return this.service.serviceGuides();
  }

  @Get('quiz')
  quiz() {
    return this.service.quiz();
  }

  @Get('organizations')
  organizations(@Query('uf') uf?: string, @Query('city') city?: string, @Query('type') type?: string) {
    return this.service.organizations({ uf, city, type });
  }

  @Get('organization-types')
  organizationTypes() {
    return this.service.organizationTypes();
  }

  @Get('news')
  news(@Query('limit', new DefaultValuePipe(24), ParseIntPipe) limit: number) {
    return this.service.news(limit);
  }

  @Get('news/:slug')
  newsBySlug(@Param('slug') slug: string) {
    return this.service.newsBySlug(slug);
  }

  @Get('news-external')
  externalNews(@Query('limit', new DefaultValuePipe(30), ParseIntPipe) limit: number) {
    return this.service.externalNews(limit);
  }

  @Get('news-ticker')
  newsTicker() {
    return this.service.newsTicker();
  }

  /** Imagens são imutáveis por id (todo upload gera um id novo): cache longo. */
  @Get('media/:id')
  @Header('Cache-Control', 'public, max-age=31536000, immutable')
  async media(@Param('id') id: string) {
    const asset = await this.service.media(id);
    return new StreamableFile(Buffer.from(asset.data), { type: asset.mimeType, length: asset.data.length });
  }

  @Get('ufs')
  ufs() {
    return this.service.ufs();
  }
}
