import { Module } from '@nestjs/common';
import { HotlinesController } from './hotlines.controller';
import { HotlinesService } from './hotlines.service';

@Module({
  controllers: [HotlinesController],
  providers: [HotlinesService],
  exports: [HotlinesService],
})
export class HotlinesModule {}
