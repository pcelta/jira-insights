import { Entity, PrimaryKey, Property, ManyToOne, OneToMany, Collection } from '@mikro-orm/core';
import { User } from './User';
import { Transition } from './Transition';

@Entity()
export class Task {
  @PrimaryKey({ type: 'number', autoincrement: true })
  id!: number;

  @Property({ type: 'string', unique: true })
  key!: string;

  @Property({ type: 'text', nullable: true })
  description?: string;

  @Property({ type: 'number', nullable: true })
  originalEstimate?: number;

  @Property({ type: 'number', nullable: true })
  estimate?: number;

  @Property({ type: 'datetime', nullable: true })
  startedAt?: Date;

  @Property({ type: 'datetime', nullable: true })
  finishedAt?: Date;

  @ManyToOne(() => User, { nullable: true })
  reporter?: User;

  @ManyToOne(() => User, { nullable: true })
  assignee?: User;

  @OneToMany(() => Transition, (transition) => transition.task)
  transitions = new Collection<Transition>(this);

  @Property()
  createdAt: Date = new Date();

  @Property({ onUpdate: () => new Date() })
  updatedAt: Date = new Date();
}
