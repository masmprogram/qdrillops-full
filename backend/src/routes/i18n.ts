import { FastifyInstance } from 'fastify';
import { DatabaseManager } from '../database/database';

/**
 * 国际化和量纲路由
 */
export async function registerI18nRoutes(app: FastifyInstance) {
  const db = DatabaseManager.getInstance().getDatabase();

  // 获取语言包
  app.get('/api/v1/i18n/:locale', async (request, reply) => {
    try {
      const { locale } = request.params as { locale: string };
      
      if (!locale) {
        return reply.status(400).send({
          code: 400,
          message: 'Locale is required',
          data: null
        });
      }

      const entries = db.prepare('SELECT msg_key, content FROM sys_i18n WHERE locale = ?').all(locale);
      
      return {
        code: 200,
        message: 'Success',
        data: entries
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

  // 获取量纲转换配置
  app.get('/api/v1/dimensions', async (request, reply) => {
    try {
      const dimensions = db.prepare('SELECT category, unit_code, is_base, factor_a, factor_b FROM sys_dimension').all();
      
      return {
        code: 200,
        message: 'Success',
        data: dimensions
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