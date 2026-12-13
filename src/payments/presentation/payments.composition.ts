import type Database from 'better-sqlite3';
import type { Router } from 'express';
import { CreatePaymentUseCase } from '#payments/application/use-cases/create-payment.use-case.ts';
import { FindAllPaymentsUseCase } from '#payments/application/use-cases/find-all-payments.use-case.ts';
import { FindPaymentByIdUseCase } from '#payments/application/use-cases/find-payment-by-id.use-case.ts';
import { SqlitePaymentRepository } from '#payments/infrastructure/repositories/sqlite.payment-repository.ts';
import { CreatePaymentController } from '#payments/presentation/controllers/create-payment.controller.ts';
import { FindAllPaymentsController } from '#payments/presentation/controllers/find-all-payments.controller.ts';
import { FindPaymentByIdController } from '#payments/presentation/controllers/find-payment-by-id.controller.ts';
import { createPaymentsRouter } from '#payments/presentation/routes/payment.routes.ts';
import type { Clock } from '#shared/domain/services/clock.ts';
import type { IdGenerator } from '#shared/domain/services/id-generator.ts';

interface PaymentsModuleDeps {
  db: Database.Database;
  idGenerator: IdGenerator;
  clock: Clock;
}

export function createPaymentsModule({
  db,
  idGenerator,
  clock,
}: PaymentsModuleDeps): Router {
  const paymentRepository = new SqlitePaymentRepository(db);

  const createPaymentUseCase = new CreatePaymentUseCase(
    paymentRepository,
    idGenerator,
    clock,
  );
  const findPaymentByIdUseCase = new FindPaymentByIdUseCase(paymentRepository);
  const findAllPaymentsUseCase = new FindAllPaymentsUseCase(paymentRepository);

  const createPaymentController = new CreatePaymentController(
    createPaymentUseCase,
  );
  const findPaymentByIdController = new FindPaymentByIdController(
    findPaymentByIdUseCase,
  );
  const findAllPaymentsController = new FindAllPaymentsController(
    findAllPaymentsUseCase,
  );

  return createPaymentsRouter(
    createPaymentController,
    findPaymentByIdController,
    findAllPaymentsController,
  );
}
