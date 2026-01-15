import { Inject, Injectable } from '@nestjs/common';
import { setValue } from './types/setValue.request';
import { Cache, CACHE_MANAGER } from '@nestjs/cache-manager';

@Injectable()
export class AppService {
  constructor(@Inject(CACHE_MANAGER) private cacheManager: Cache) {}
  async post(data: setValue) {
    //will not give err when cacheManger is not available
    await this.cacheManager.set(data.key, data.value);
    return 'data is set in redis';
  }

  async getData(key: string) {
    return await this.cacheManager.get(key);
  }
}
