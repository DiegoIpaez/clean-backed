# Plantilla: contrato de repositorio

Ruta: `src/<module>/domain/repositories/<entity>.repository.ts`
Basada en: `src/payments/domain/repositories/payment.repository.ts`

Declara solo los métodos que los casos de uso necesitan. Define cómo buscar y guardar <entidades> sin elegir una tecnología de almacenamiento: invierte la dependencia hacia una abstracción; sin él, los casos de uso quedarían acoplados a un repositorio concreto.

```ts
import type { <Entity> } from '../entities/<entity>.entity.ts';

export interface <Entity>Repository {
  findById(id: string): Promise<<Entity> | undefined>;
  findBy<Field>(<field>: string): Promise<<Entity> | undefined>;
  findAll(): Promise<<Entity>[]>;
  save(<entityVar>: <Entity>): Promise<void>;
}
```
