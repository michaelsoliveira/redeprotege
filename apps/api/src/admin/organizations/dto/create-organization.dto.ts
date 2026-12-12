import { ContentStatus, OrgType } from '@prisma/client';
import { IsEnum, IsInt, IsLatitude, IsLongitude, IsOptional, IsString, Length, Min } from 'class-validator';

export class CreateOrganizationDto {
  @IsString()
  name!: string;

  @IsEnum(OrgType)
  type!: OrgType;

  @IsString()
  @Length(2, 2)
  uf!: string;

  @IsString()
  city!: string;

  @IsOptional()
  @IsString()
  address?: string;

  @IsOptional()
  @IsString()
  phone?: string;

  @IsOptional()
  @IsString()
  hours?: string;

  @IsOptional()
  @IsLatitude()
  latitude?: number;

  @IsOptional()
  @IsLongitude()
  longitude?: number;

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
