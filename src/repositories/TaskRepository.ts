import { inject, injectable } from 'tsyringe';
import { MikroORM } from '@mikro-orm/postgresql';
import { EntityManager } from '@mikro-orm/core';
import { Task } from '../entities/Task';

@injectable()
export class TaskRepository {
  private em?: EntityManager;

  constructor(@inject('MikroORM') protected readonly orm: MikroORM) {}

  protected getEM(): EntityManager {
    if (!this.em) {
      this.em = this.orm.em.fork();
    }

    return this.em;
  }

  public persist(task: Task, flush: boolean): Task {
    this.getEM().persist(task);

    if (flush) {
      this.getEM().flush();
    }

    return task;
  }

  public async findByKey(key: string): Promise<Task | null> {
    const task = await this.getEM().find(Task, {
      key: {
        $eq: key,
      },
    });

    if (task.length === 0) {
      return null;
    }

    return task[0];
  }
}
