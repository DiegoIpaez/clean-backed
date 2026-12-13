import { Payment } from '#payments/domain/entities/payment.entity.ts';
import type { PaymentRepository } from '#payments/domain/repositories/payment.repository.ts';
import { NotFoundError } from '#shared/domain/errors/domain.errors.ts';

export class FindPaymentByIdUseCase {
  private readonly repository: PaymentRepository;

  constructor(repository: PaymentRepository) {
    this.repository = repository;
  }

  async execute(id: string): Promise<Payment> {
    const payment = await this.repository.findById(Payment.normalizeId(id));

    if (!payment) {
      throw new NotFoundError('Pago no encontrado');
    }

    return payment;
  }
}
