import { Entity, PrimaryKey, Property, ManyToOne } from '@mikro-orm/core';
import { User } from './User';
import { Task } from './Task';

@Entity()
export class Transition {
  @PrimaryKey({ type: 'number', autoincrement: true })
  id!: number;

  @ManyToOne(() => Task)
  task!: Task;

  @Property({ type: 'string' })
  status!: string;

  @Property({ type: 'date' })
  createdAt: Date = new Date();

  @ManyToOne(() => User)
  performedBy!: User;
}
