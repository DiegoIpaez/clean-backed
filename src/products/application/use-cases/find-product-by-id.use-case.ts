import { Product } from '#products/domain/entities/product.entity.ts';
import type { ProductRepository } from '#products/domain/repositories/product.repository.ts';
import { NotFoundError } from '#shared/domain/errors/domain.errors.ts';

export class FindProductByIdUseCase {
  private readonly repository: ProductRepository;

  constructor(repository: ProductRepository) {
    this.repository = repository;
  }

  async execute(id: string): Promise<Product> {
    const product = await this.repository.findById(Product.normalizeId(id));

    if (!product) {
      throw new NotFoundError('Producto no encontrado');
    }

    return product;
  }
}
