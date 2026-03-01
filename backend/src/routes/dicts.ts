import { FastifyInstance } from 'fastify';
import { DatabaseManager } from '../database/database';

/**
 * 业务字典路由
 */
export async function registerDictRoutes(app: FastifyInstance) {
  const db = DatabaseManager.getInstance().getDatabase();

  // 获取分类字典
  app.get('/api/v1/dicts/:type', async (request, reply) => {
    try {
      const { type } = request.params as { type: string };
      
      if (!type) {
        return reply.status(400).send({
          code: 400,
          message: 'Dictionary type is required',
          data: null
        });
      }

      const dicts = db.prepare('SELECT id, dict_type, dict_value, parent_id FROM sys_dict WHERE dict_type = ? AND is_active = 1').all(type);
      
      return {
        code: 200,
        message: 'Success',
        data: dicts
      };
    } catch (error) {
      app.log.error(error);
      return reply.status(500).send({
        code: 500,
        message: 'Internal server error',
        data: null
      });
    }
  });
}