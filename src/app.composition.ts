import { join } from 'node:path';
import cors from 'cors';
import { Router } from 'express';
import helmet from 'helmet';
import morgan from 'morgan';
import { createPaymentsModule } from './payments/presentation/payments.composition.ts';
import { createProductsModule } from './products/presentation/products.composition.ts';
import { createExpressApp } from './server/presentation/config/express.config.ts';
import { createPublicRouter } from './server/presentation/routes/public.routes.ts';
import { SystemClock } from './shared/infrastructure/clock/system.clock.ts';
import { createSqliteDatabase } from './shared/infrastructure/database/sqlite.database.ts';
import { CryptoIdGenerator } from './shared/infrastructure/ids/crypto.id-generator.ts';
import { createUsersModule } from './users/presentation/users.composition.ts';

export function createApp() {
  const db = createSqliteDatabase(
    join(import.meta.dirname, '..', 'data', 'clean-database.db'),
  );
  const idGenerator = new CryptoIdGenerator();
  const clock = new SystemClock();

  const router = Router();

  router.use(cors());
  router.use(helmet());
  router.use(morgan('dev'));

  router.use('/', createPublicRouter());
  router.use('/users', createUsersModule({ db, idGenerator }));
  router.use('/payments', createPaymentsModule({ db, idGenerator, clock }));
  router.use('/products', createProductsModule({ db, idGenerator }));

  return createExpressApp(router);
}
