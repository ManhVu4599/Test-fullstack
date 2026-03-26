import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Student } from './student.entity';

@Injectable()
export class StudentsService {
  constructor(
    @InjectRepository(Student)
    private repo: Repository<Student>,
  ) {}

  create(data) {
    return this.repo.save({
      ...data,
      parent: { id: data.parent_id },
    });
  }

  findOne(id: number) {
    return this.repo.findOne({
      where: { id },
      relations: ['parent'],
    });
  }
}