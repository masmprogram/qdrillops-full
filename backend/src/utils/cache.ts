/**
 * 简单的内存缓存实现
 * 用于缓存国际化字典和量纲配置
 */
export class MemoryCache {
  private static instance: MemoryCache;
  private cache: Map<string, { data: any; expiresAt: number }>;

  private constructor() {
    this.cache = new Map();
  }

  public static getInstance(): MemoryCache {
    if (!MemoryCache.instance) {
      MemoryCache.instance = new MemoryCache();
    }
    return MemoryCache.instance;
  }

  /**
   * 设置缓存项
   * @param key 缓存键
   * @param data 缓存数据
   * @param ttl 过期时间（毫秒），默认24小时
   */
  public set(key: string, data: any, ttl: number = 24 * 60 * 60 * 1000): void {
    const expiresAt = Date.now() + ttl;
    this.cache.set(key, { data, expiresAt });
  }

  /**
   * 获取缓存项
   * @param key 缓存键
   * @returns 缓存数据或undefined
   */
  public get(key: string): any | undefined {
    const item = this.cache.get(key);
    if (!item) {
      return undefined;
    }

    if (Date.now() > item.expiresAt) {
      this.cache.delete(key);
      return undefined;
    }

    return item.data;
  }

  /**
   * 检查缓存是否存在且未过期
   */
  public has(key: string): boolean {
    return this.get(key) !== undefined;
  }

  /**
   * 清除缓存
   */
  public clear(): void {
    this.cache.clear();
  }
}