import { inject, injectable } from 'tsyringe';
import { User } from '../entities/User';
import { MikroORM } from '@mikro-orm/postgresql';
import { EntityManager } from '@mikro-orm/core';

@injectable()
export class UserRepository {
  constructor(@inject('MikroORM') protected readonly orm: MikroORM) {}

  protected getEM(): EntityManager {
    return this.orm.em.fork();
  }

  public persist(user: User): User {
    this.getEM().persist(user);

    return user;
  }

  public async findByExternalUid(externalUid: string): User {
    const result = await this.getEM().find(User, {
      externalUid: {
        $eq: externalUid,
      },
    });
  }
}
