import { PartialType } from '@nestjs/mapped-types';
import { CreateQuizItemDto } from './create-quiz-item.dto';

export class UpdateQuizItemDto extends PartialType(CreateQuizItemDto) {}
