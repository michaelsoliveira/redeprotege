import { IsOptional, IsString, IsUrl, Matches, MaxLength } from 'class-validator';

/**
 * Sem `status`: a notícia nasce como rascunho e só vai ao ar pela rota
 * `PATCH /admin/news/:id/publish`, restrita a ADMIN.
 */
export class CreateNewsDto {
  @IsString()
  @MaxLength(200)
  title!: string;

  /** Opcional: gerado a partir do título quando omitido. */
  @IsOptional()
  @IsString()
  @Matches(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, { message: 'slug deve ser kebab-case (ex.: nova-casa-da-mulher)' })
  slug?: string;

  @IsString()
  @MaxLength(400)
  summary!: string;

  @IsString()
  @MaxLength(20000)
  body!: string;

  @IsOptional()
  @IsString()
  coverImageId?: string | null;

  @IsOptional()
  @IsString()
  @MaxLength(250)
  coverImageAlt?: string;

  @IsOptional()
  @IsString()
  @MaxLength(160)
  coverCredit?: string;

  @IsOptional()
  @IsString()
  @MaxLength(80)
  city?: string;

  @IsOptional()
  @IsString()
  @MaxLength(120)
  sourceName?: string;

  @IsOptional()
  @IsUrl({ protocols: ['http', 'https'], require_protocol: true }, { message: 'sourceUrl deve ser uma URL http(s) completa' })
  sourceUrl?: string;
}
