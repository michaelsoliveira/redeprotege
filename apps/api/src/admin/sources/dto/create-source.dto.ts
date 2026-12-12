import { IsDateString, IsOptional, IsString, IsUrl } from 'class-validator';

export class CreateSourceDto {
  @IsString()
  title!: string;

  @IsOptional()
  @IsString()
  publisher?: string;

  @IsOptional()
  @IsString()
  citation?: string;

  @IsOptional()
  @IsUrl()
  url?: string;

  @IsOptional()
  @IsDateString()
  publishedAt?: string;
}
