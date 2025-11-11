import { Entity, PrimaryKey, Property, Collection, OneToMany } from '@mikro-orm/core';
import { Task } from './Task';
import { Transition } from './Transition';

@Entity()
export class User {
  @PrimaryKey({ type: 'number', autoincrement: true })
  id!: string;

  @Property({ type: 'string' })
  externalUid!: string;

  @Property({ type: 'string' })
  name!: string;

  @Property({ type: 'string' })
  email!: string;

  @OneToMany(() => Task, (task) => task.reporter)
  reportedTasks = new Collection<Task>(this);

  @OneToMany(() => Task, (task) => task.assignee)
  assignedTasks = new Collection<Task>(this);

  @OneToMany(() => Transition, (transition) => transition.performedBy)
  transitions = new Collection<Transition>(this);

  @Property()
  createdAt: Date = new Date();

  @Property({ onUpdate: () => new Date() })
  updatedAt: Date = new Date();
}
