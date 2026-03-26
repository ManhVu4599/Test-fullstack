import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('parents')
export class Parent {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column()
  phone: string;

  @Column()
  email: string;
}