import { ContentStatus } from '@prisma/client';
import { IsEnum, IsInt, IsOptional, IsString, Matches, Min } from 'class-validator';

export class CreateServiceGuideDto {
  @IsString()
  @Matches(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, { message: 'slug deve ser kebab-case' })
  slug!: string;

  @IsString()
  title!: string;

  @IsString()
  body!: string;

  @IsOptional()
  @IsInt()
  @Min(0)
  orderIndex?: number;

  @IsOptional()
  @IsEnum(ContentStatus)
  status?: ContentStatus;

  @IsOptional()
  @IsString()
  sourceId?: string;
}
