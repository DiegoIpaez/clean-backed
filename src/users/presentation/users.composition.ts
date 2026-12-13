import type Database from 'better-sqlite3';
import type { Router } from 'express';
import type { IdGenerator } from '#shared/domain/services/id-generator.ts';
import { FindUserByEmailUseCase } from '#users/application/use-cases/find-user-by-email.use-case.ts';
import { RegisterUserUseCase } from '#users/application/use-cases/register-user.use-case.ts';
import { SqliteUserRepository } from '#users/infrastructure/repositories/sqlite.user-repository.ts';
import { FindUserByEmailController } from '#users/presentation/controllers/find-user-by-email.controller.ts';
import { RegisterUserController } from '#users/presentation/controllers/register-user.controller.ts';
import { createUsersRouter } from '#users/presentation/routes/user.routes.ts';

interface UsersModuleDeps {
  db: Database.Database;
  idGenerator: IdGenerator;
}

export function createUsersModule({
  db,
  idGenerator,
}: UsersModuleDeps): Router {
  const userRepository = new SqliteUserRepository(db);

  const registerUserUseCase = new RegisterUserUseCase(
    userRepository,
    idGenerator,
  );
  const findUserByEmailUseCase = new FindUserByEmailUseCase(userRepository);

  const registerUserController = new RegisterUserController(
    registerUserUseCase,
  );
  const findUserByEmailController = new FindUserByEmailController(
    findUserByEmailUseCase,
  );

  return createUsersRouter(registerUserController, findUserByEmailController);
}
