import { Module } from '@nestjs/common';
import { QuizItemsController } from './quiz-items.controller';
import { QuizItemsService } from './quiz-items.service';

@Module({
  controllers: [QuizItemsController],
  providers: [QuizItemsService],
  exports: [QuizItemsService],
})
export class QuizItemsModule {}
