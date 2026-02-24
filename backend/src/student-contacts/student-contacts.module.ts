import { Module } from '@nestjs/common';
import { StudentContactsService } from './student-contacts.service';
import { StudentContactsController } from './student-contacts.controller';

@Module({
  providers: [StudentContactsService],
  controllers: [StudentContactsController],
})
export class StudentContactsModule {}
