import { FastifyInstance } from 'fastify';

/**
 * 全局响应包装器
 */
export async function setupResponseWrapper(app: FastifyInstance) {
  // 在发送响应前包装数据
  app.addHook('onSend', async (request, reply, payload) => {
    if (typeof payload === 'object' && payload !== null) {
      // 如果已经是标准格式，直接返回
      if ('code' in payload) {
        return payload;
      }
      
      // 包装成功响应
      return {
        code: 200,
        message: 'Success',
        data: payload,
        traceId: request.id || Date.now().toString()
      };
    }
    return payload;
  });

  // 错误处理
  app.setErrorHandler((error, request, reply) => {
    app.log.error(error);
    
    // 包装错误响应
    reply.status(500).send({
      code: 500,
      message: 'Internal Server Error',
      data: null,
      traceId: request.id || Date.now().toString()
    });
  });
}