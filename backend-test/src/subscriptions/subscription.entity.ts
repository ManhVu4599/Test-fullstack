import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Student } from '../students/student.entity';

@Entity('subscriptions')
export class Subscription {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Student, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'student_id' })
  student: Student;

  @Column()
  package_name: string;

  @Column()
  start_date: Date;

  @Column()
  end_date: Date;

  @Column()
  total_sessions: number;

  @Column({ default: 0 })
  used_sessions: number;
}