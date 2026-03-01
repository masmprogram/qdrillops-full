import { FastifyInstance } from 'fastify';
import { registerAuthRoutes } from './auth';
import { registerI18nRoutes } from './i18n';
import { registerDictRoutes } from './dicts';
import { registerAuditLogRoutes } from './audit-logs';

/**
 * 注册所有API路由
 */
export async function registerRoutes(app: FastifyInstance) {
  // 身份认证路由
  await registerAuthRoutes(app);
  
  // 国际化路由
  await registerI18nRoutes(app);
  
  // 业务字典路由
  await registerDictRoutes(app);
  
  // 审计日志路由
  await registerAuditLogRoutes(app);
}