import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { Class } from './class.entity';
import { ClassRegistration } from './registration.entity';
import { Subscription } from '../subscriptions/subscription.entity';
import { ClassesController } from './classes.controller';
import { ClassesService } from './classes.service';
import { RegistrationsController } from './registrations.controller';
import { Student } from 'src/students/student.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Class, ClassRegistration, Subscription, Student])],
  providers: [ClassesService],
  controllers: [ClassesController, RegistrationsController],
})
export class ClassesModule {}