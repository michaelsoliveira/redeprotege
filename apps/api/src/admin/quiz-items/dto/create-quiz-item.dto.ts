import { ContentStatus } from '@prisma/client';
import { IsEnum, IsInt, IsOptional, IsString, Min } from 'class-validator';

export class CreateQuizItemDto {
  @IsString()
  situation!: string;

  @IsString()
  tag!: string;

  @IsString()
  explanation!: string;

  @IsOptional()
  @IsString()
  violenceTypeId?: string;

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
