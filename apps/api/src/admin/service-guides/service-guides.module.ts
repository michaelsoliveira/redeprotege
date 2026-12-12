import { Module } from '@nestjs/common';
import { ServiceGuidesController } from './service-guides.controller';
import { ServiceGuidesService } from './service-guides.service';

@Module({
  controllers: [ServiceGuidesController],
  providers: [ServiceGuidesService],
  exports: [ServiceGuidesService],
})
export class ServiceGuidesModule {}
