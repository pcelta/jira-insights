import { inject, injectable } from 'tsyringe';
import { User } from '../entities/User';
import { MikroORM } from '@mikro-orm/postgresql';
import { EntityManager } from '@mikro-orm/core';

@injectable()
export class UserRepository {
  private em?: EntityManager;

  constructor(@inject('MikroORM') protected readonly orm: MikroORM) {}

  protected getEM(): EntityManager {
    if (!this.em) {
      this.em = this.orm.em.fork();
    }

    return this.em;
  }

  public persist(user: User, flush: boolean): User {
    this.getEM().persist(user);

    if (flush) {
      this.getEM().flush();
    }

    return user;
  }

  public async findByExternalUid(externalUid: string): Promise<User | null> {
    const user = await this.getEM().find(User, {
      externalUid: {
        $eq: externalUid,
      },
    });

    if (user.length === 0) {
      return null;
    }

    return user[0];
  }
}
