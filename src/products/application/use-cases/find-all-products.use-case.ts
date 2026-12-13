import type { Product } from '#products/domain/entities/product.entity.ts';
import type { ProductRepository } from '#products/domain/repositories/product.repository.ts';

export class FindAllProductsUseCase {
  private readonly repository: ProductRepository;

  constructor(repository: ProductRepository) {
    this.repository = repository;
  }

  async execute(): Promise<Product[]> {
    return this.repository.findAll();
  }
}
