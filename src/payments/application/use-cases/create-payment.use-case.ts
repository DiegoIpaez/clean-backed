import { ConflictError } from '../../../shared/domain/errors/domain.errors.ts';
import type { Clock } from '../../../shared/domain/services/clock.ts';
import type { IdGenerator } from '../../../shared/domain/services/id-generator.ts';
import {
  type CreatePaymentData,
  Payment,
} from '../../domain/entities/payment.entity.ts';
import type { PaymentRepository } from '../../domain/repositories/payment.repository.ts';

export class CreatePaymentUseCase {
  private readonly repository: PaymentRepository;
  private readonly idGenerator: IdGenerator;
  private readonly clock: Clock;

  constructor(
    repository: PaymentRepository,
    idGenerator: IdGenerator,
    clock: Clock,
  ) {
    this.repository = repository;
    this.idGenerator = idGenerator;
    this.clock = clock;
  }

  async execute(input: CreatePaymentData): Promise<Payment> {
    const payment = Payment.create({
      ...input,
      id: this.idGenerator.generate(),
      createdAt: this.clock.now(),
    });

    if (await this.repository.findByReference(payment.reference)) {
      throw new ConflictError('La referencia ya está registrada');
    }

    await this.repository.save(payment);
    return payment;
  }
}
