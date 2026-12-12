import { PartialType } from '@nestjs/mapped-types';
import { CreateViolenceTypeDto } from './create-violence-type.dto';

export class UpdateViolenceTypeDto extends PartialType(CreateViolenceTypeDto) {}
