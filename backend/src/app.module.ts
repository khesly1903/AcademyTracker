import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { LoadedModule } from './loaded/loaded.module';
import { AutoloadedModule } from './autoloaded/autoloaded.module';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { AcademiesModule } from './academies/academies.module';
import { StudentsModule } from './students/students.module';
import { StudentContactsModule } from './student-contacts/student-contacts.module';
import { InstructorsModule } from './instructors/instructors.module';
import { ProgramsModule } from './programs/programs.module';
import { SessionsModule } from './sessions/sessions.module';
import { AttendanceModule } from './attendance/attendance.module';
import { SkillsModule } from './skills/skills.module';
import { PaymentsModule } from './payments/payments.module';
import { NotificationsModule } from './notifications/notifications.module';
import { ReportsModule } from './reports/reports.module';
import { AuditLogModule } from './audit-log/audit-log.module';

@Module({
  imports: [
    LoadedModule,
    AutoloadedModule,
    PrismaModule,
    AuthModule,
    UsersModule,
    AcademiesModule,
    StudentsModule,
    StudentContactsModule,
    InstructorsModule,
    ProgramsModule,
    SessionsModule,
    AttendanceModule,
    SkillsModule,
    PaymentsModule,
    NotificationsModule,
    ReportsModule,
    AuditLogModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
