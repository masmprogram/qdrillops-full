import { FastifyInstance } from 'fastify';
import { DatabaseManager } from '../database/database';

/**
 * 审计日志路由
 */
export async function registerAuditLogRoutes(app: FastifyInstance) {
  const db = DatabaseManager.getInstance().getDatabase();

  // 审计日志分页查询
  app.get('/api/v1/audit-logs', async (request, reply) => {
    try {
      const query = request.query as {
        operator_id?: string;
        start_time?: string;
        end_time?: string;
        page?: string;
        limit?: string;
      };

      let sql = 'SELECT * FROM sys_log_audit WHERE 1=1';
      const params: any[] = [];

      if (query.operator_id) {
        sql += ' AND operator_id = ?';
        params.push(parseInt(query.operator_id));
      }

      if (query.start_time && query.end_time) {
        sql += ' AND created_at BETWEEN ? AND ?';
        params.push(query.start_time, query.end_time);
      }

      sql += ' ORDER BY created_at DESC';

      // 分页处理
      const page = parseInt(query.page || '1');
      const limit = Math.min(parseInt(query.limit || '20'), 100); // 最大100条
      const offset = (page - 1) * limit;

      sql += ' LIMIT ? OFFSET ?';
      params.push(limit, offset);

      const logs = db.prepare(sql).all(...params);
      
      return {
        code: 200,
        message: 'Success',
        data: {
          logs,
          pagination: {
            page,
            limit,
            total: logs.length
          }
        }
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