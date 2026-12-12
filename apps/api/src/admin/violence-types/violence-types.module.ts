import { Module } from '@nestjs/common';
import { ViolenceTypesController } from './violence-types.controller';
import { ViolenceTypesService } from './violence-types.service';

@Module({
  controllers: [ViolenceTypesController],
  providers: [ViolenceTypesService],
  exports: [ViolenceTypesService],
})
export class ViolenceTypesModule {}
