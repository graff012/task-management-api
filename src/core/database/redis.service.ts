import { Injectable, Logger } from '@nestjs/common';
import { error, profile } from 'console';
import Redis from 'ioredis';

@Injectable()
export class RedisService {
  private logger: Logger;
  private redis: Redis;

  constructor() {
    this.logger = new Logger(RedisService.name);

    this.redis = new Redis({
      port: +(process.env.REDIS_PORT as string),
      host: process.env.REDIS_HOST as string,
    });

    this.redis.on('connect', () => {
      this.logger.log('Redis connected');
    });
    this.redis.on('error', (err) => {
      this.logger.error(err);
      this.redis.quit();
      process.exit(1);
    });
  }
}
