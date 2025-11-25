import { inject, injectable } from 'tsyringe';
import { UserRepository } from '../repositories/UserRepository';
import { User } from '../entities/User';

@injectable()
export class UserService {
  constructor(@inject(UserRepository) protected readonly userRepository: UserRepository) {}

  public async save(user: User): Promise<User> {
    const existingUser = await this.userRepository.findByExternalUid(user.externalUid);
    if (existingUser) {

      return existingUser;
    }

    return this.userRepository.persist(user, false);
  }
}
