import { FastifyInstance } from 'fastify';

/**
 * 限流中间件配置
 */
export async function setupRateLimit(app: FastifyInstance) {
  // 由于我们使用的是微型服务器，这里简化限流逻辑
  // 在实际生产环境中，可以使用 @fastify/rate-limit 插件
  app.addHook('onRequest', async (request, reply) => {
    // 简单的IP限流逻辑（演示用）
    const clientIp = request.ip || request.headers['x-forwarded-for'] as string || 'unknown';
    // 实际实现中应该使用内存缓存或Redis来跟踪请求频率
  });
}