import type { User } from '#users/domain/entities/user.entity.ts';

export interface UserRepository {
  findByEmail(email: string): Promise<User | undefined>;
  save(user: User): Promise<void>;
}
