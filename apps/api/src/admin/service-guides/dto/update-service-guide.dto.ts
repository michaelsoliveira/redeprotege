import { PartialType } from '@nestjs/mapped-types';
import { CreateServiceGuideDto } from './create-service-guide.dto';

export class UpdateServiceGuideDto extends PartialType(CreateServiceGuideDto) {}
