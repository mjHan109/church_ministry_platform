import { Module } from '@nestjs/common';
import { WorshipController } from './worship.controller';
import { WorshipService } from './worship.service';
import { AuditService } from '../../common/services/audit.service';

@Module({
  controllers: [WorshipController],
  providers: [WorshipService, AuditService],
})
export class WorshipModule {}
