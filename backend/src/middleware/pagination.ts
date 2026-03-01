import { FastifyInstance } from 'fastify';

/**
 * 分页中间件配置
 */
export async function setupPagination(app: FastifyInstance) {
  // 在实际应用中，分页逻辑通常在具体的路由处理器中实现
  // 这里提供一个全局的分页参数处理
  app.addHook('onRequest', async (request, reply) => {
    // 确保分页参数有默认值
    if (request.method === 'GET' && request.url.includes('/api/v1/')) {
      const query = request.query as any;
      if (query.page === undefined) query.page = '1';
      if (query.limit === undefined) query.limit = '20';
    }
  });
}