import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Student } from './student.entity';
import { Parent } from '../parents/parent.entity';
import { StudentsController } from './students.controller';
import { StudentsService } from './students.service';

@Module({
  imports: [TypeOrmModule.forFeature([Student, Parent])],
  providers: [StudentsService],
  controllers: [StudentsController],
})
export class StudentsModule {}