import type { Payment } from '#payments/domain/entities/payment.entity.ts';
import type { PaymentRepository } from '#payments/domain/repositories/payment.repository.ts';

export class FindAllPaymentsUseCase {
  private readonly repository: PaymentRepository;

  constructor(repository: PaymentRepository) {
    this.repository = repository;
  }

  async execute(): Promise<Payment[]> {
    return this.repository.findAll();
  }
}
