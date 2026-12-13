import type { Clock } from '#shared/domain/services/clock.ts';

export class SystemClock implements Clock {
  now(): Date {
    return new Date();
  }
}
