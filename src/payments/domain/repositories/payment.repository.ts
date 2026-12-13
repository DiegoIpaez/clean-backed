import type { Payment } from '#payments/domain/entities/payment.entity.ts';

export interface PaymentRepository {
  findById(id: string): Promise<Payment | undefined>;
  findByReference(reference: string): Promise<Payment | undefined>;
  findAll(): Promise<Payment[]>;
  save(payment: Payment): Promise<void>;
}
