import { Injectable, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Subscription } from './subscription.entity';

@Injectable()
export class SubscriptionsService {
  constructor(
    @InjectRepository(Subscription)
    private repo: Repository<Subscription>,
  ) {}

  create(data) {
    return this.repo.save({
      ...data,
      student: { id: data.student_id },
    });
  }

  findOne(id: number) {
    return this.repo.findOne({
      where: { id },
      relations: ['student'],
    });
  }

  async use(id: number) {
    const sub = await this.repo.findOne({ where: { id } });

    if (!sub) throw new Error('Not found');

    if (sub.used_sessions >= sub.total_sessions) {
      throw new BadRequestException('No sessions left');
    }

    sub.used_sessions += 1;

    return this.repo.save(sub);
  }
}