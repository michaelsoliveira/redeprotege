import { PartialType } from '@nestjs/mapped-types';
import { CreateHotlineDto } from './create-hotline.dto';

export class UpdateHotlineDto extends PartialType(CreateHotlineDto) {}
