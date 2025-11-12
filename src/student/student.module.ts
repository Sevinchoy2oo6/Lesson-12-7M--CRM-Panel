import { Module } from '@nestjs/common';
import { StudentService } from './student.service';
import { StudentsController } from './student.controller';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  controllers: [StudentsController],
  providers: [StudentService],
})
export class StudentsModule {}
