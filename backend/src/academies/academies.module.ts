import { Module } from '@nestjs/common';
import { AcademiesService } from './academies.service';
import { AcademiesController } from './academies.controller';

@Module({
  providers: [AcademiesService],
  controllers: [AcademiesController],
})
export class AcademiesModule {}
