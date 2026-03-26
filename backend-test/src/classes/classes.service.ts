import { Injectable, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Class } from './class.entity';
import { ClassRegistration } from './registration.entity';
import { Subscription } from '../subscriptions/subscription.entity';

@Injectable()
export class ClassesService {
    constructor(
        @InjectRepository(Class)
        private classRepo: Repository<Class>,

        @InjectRepository(ClassRegistration)
        private regRepo: Repository<ClassRegistration>,

        @InjectRepository(Subscription)
        private subRepo: Repository<Subscription>,
    ) { }

    async create(data) {
        return this.classRepo.save(data);
    }

    async findByDay(day: number) {
        return this.classRepo.find({ where: { day_of_week: day } });
    }

    async register(classId: number, studentId: number) {
        const cls = await this.classRepo.findOne({ where: { id: classId } });
        if (!cls) {
            throw new Error('Class not found');
        }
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
            .where('r.student.id = :studentId', { studentId })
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

        if (!sub || new Date() > sub.end_date || sub.used_sessions >= sub.total_sessions) {
            throw new BadRequestException('Invalid subscription');
        }

        const reg = this.regRepo.create({
            class: { id: classId },
            student: { id: studentId },
        });

        await this.regRepo.save(reg);

        sub.used_sessions += 1;
        await this.subRepo.save(sub);

        return reg;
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