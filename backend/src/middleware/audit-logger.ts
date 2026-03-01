import { FastifyInstance } from 'fastify';
import { DatabaseManager } from '../database/database';

/**
 * 审计日志全局钩子
 */
export async function setupAuditLogger(app: FastifyInstance) {
  const db = DatabaseManager.getInstance().getDatabase();

  // 在响应后记录审计日志（异步）
  app.addHook('onResponse', async (request, reply) => {
    try {
      // 只记录写操作
      if (['POST', 'PUT', 'DELETE'].includes(request.method)) {
        // 简化的审计日志记录
        const logEntry = {
          operator_id: 1, // 临时使用固定用户ID
          action_type: `${request.method}_${request.url.replace('/api/v1/', '')}`,
          target_data: JSON.stringify({
            url: request.url,
            method: request.method,
            body: request.body,
            timestamp: new Date().toISOString()
          }),
          created_at: new Date().toISOString()
        };

        // 异步插入审计日志
        setTimeout(() => {
          try {
            db.prepare(`
              INSERT INTO sys_log_audit (operator_id, action_type, target_data, created_at)
              VALUES (?, ?, ?, ?)
            `).run(
              logEntry.operator_id,
              logEntry.action_type,
              logEntry.target_data,
              logEntry.created_at
            );
          } catch (err) {
            console.error('Failed to log audit entry:', err);
          }
        }, 0);
      }
    } catch (error) {
      console.error('Audit logger error:', error);
    }
  });
}