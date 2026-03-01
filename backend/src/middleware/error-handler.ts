import { FastifyInstance, FastifyError } from 'fastify';

/**
 * 全局错误处理中间件
 */
export function registerErrorHandler(app: FastifyInstance) {
  app.setErrorHandler((error: FastifyError, request, reply) => {
    app.log.error(error);
    
    // 标准化错误响应
    const response = {
      code: error.statusCode || 500,
      message: error.message || 'Internal Server Error',
      data: null,
      traceId: request.id
    };
    
    reply.status(response.code).send(response);
  });
}