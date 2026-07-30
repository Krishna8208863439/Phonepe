import { Module } from '@nestjs/common';
import { UpiController } from './upi.controller';
import { UpiService } from './upi.service';

@Module({
  controllers: [UpiController],
  providers: [UpiService],
  exports: [UpiService],
})
export class UpiModule {}
