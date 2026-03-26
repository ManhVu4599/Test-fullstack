import { Injectable, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';

import { Class } from './class.entity';
import { ClassRegistration } from './registration.entity';
import { Subscription } from '../subscriptions/subscription.entity';
import { Student } from 'src/students/student.entity';

@Injectable()
export class ClassesService {
    constructor(
        @InjectRepository(Class)
        private classRepo: Repository<Class>,

        @InjectRepository(ClassRegistration)
        private regRepo: Repository<ClassRegistration>,

        @InjectRepository(Subscription)
        private subRepo: Repository<Subscription>,

        @InjectRepository(Student)
        private studentRepo: Repository<Student>,

        private dataSource: DataSource,
    ) { }

    async create(data) {
        return this.classRepo.save(data);
    }

    async findByDay(day: number) {
        return this.classRepo.find({ where: { day_of_week: day } });
    }

    async register(classId: number, studentId: number) {
        console.log(studentId, classId);
        const cls = await this.classRepo.findOne({ where: { id: classId } });
        if (!cls) throw new BadRequestException('Class not found');

        const student = await this.studentRepo.findOne({ where: { id: studentId } });
        if (!student) throw new BadRequestException('Student not found');

        // check duplicate
        const existing = await this.regRepo.findOne({
            where: {
                class: { id: classId },
                student: { id: studentId },
            },
        });

        if (existing) throw new BadRequestException('Already registered');

        // check full
        const count = await this.regRepo.count({
            where: { class: { id: classId } },
        });

        if (count >= cls.max_students) {
            throw new BadRequestException('Class full');
        }

        // check conflict
        const conflict = await this.regRepo
            .createQueryBuilder('r')
            .leftJoin('r.class', 'c')
            .leftJoin('r.student', 's')
            .where('s.id = :studentId', { studentId })
            .andWhere('c.day_of_week = :day', { day: cls.day_of_week })
            .andWhere('c.time_slot = :slot', { slot: cls.time_slot })
            .getOne();

        if (conflict) {
            throw new BadRequestException('Schedule conflict');
        }

        // check subscription
        const sub = await this.subRepo.findOne({
            where: { student: { id: studentId } },
        });
        
        if (!sub) throw new BadRequestException('No subscription');

        if (new Date() > new Date(sub.end_date)) {
            throw new BadRequestException('Subscription expired');
        }

        if (sub.used_sessions >= sub.total_sessions) {
            throw new BadRequestException('No sessions left');
        }

        return await this.dataSource.transaction(async manager => {
            const reg = manager.create(ClassRegistration, {
                class: { id: classId },
                student: { id: studentId },
            });

            await manager.save(reg);

            sub.used_sessions += 1;
            await manager.save(sub);

            return reg;
        });
    }

    async cancel(regId: number) {
        const reg = await this.regRepo.findOne({
            where: { id: regId },
            relations: ['student', 'class'],
        });

        if (!reg) throw new Error('Not found');

        const sub = await this.subRepo.findOne({
            where: { student: { id: reg.student.id } },
        });
        if (!sub) {
            throw new Error('sub not found');
        }
        const now = new Date();
        const classTime = new Date(); // TODO: parse time_slot

        const diff = (classTime.getTime() - now.getTime()) / 3600000;

        if (diff > 24) {
            sub.used_sessions -= 1;
            await this.subRepo.save(sub);
        }

        await this.regRepo.remove(reg);

        return { message: 'Cancelled' };
    }
}