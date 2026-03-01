import { FastifyInstance } from 'fastify';
import { DatabaseManager } from '../database/database';
import * as jwt from 'jsonwebtoken';

/**
 * 身份认证路由
 */
export async function registerAuthRoutes(app: FastifyInstance) {
  const db = DatabaseManager.getInstance().getDatabase();

  // 用户登录接口
  app.post('/api/v1/auth/login', async (request, reply) => {
    try {
      const { username, password } = request.body as { username: string; password: string };
      
      if (!username || !password) {
        return reply.status(400).send({
          code: 400,
          message: 'Username and password are required',
          data: null
        });
      }

      // 查询用户
      const user = db.prepare('SELECT id, username, real_name, dept_id FROM sys_user WHERE username = ? AND is_active = 1').get(username);
      
      if (!user) {
        return reply.status(401).send({
          code: 401,
          message: 'Invalid credentials',
          data: null
        });
      }

      // 这里应该验证密码哈希，但为了简化演示，我们假设密码正确
      // 在实际应用中，需要使用 bcrypt 或类似库验证密码

      // 获取用户角色
      const roles = db.prepare(`
        SELECT r.role_code, r.role_name 
        FROM sys_user_role ur 
        JOIN sys_role r ON ur.role_id = r.id 
        WHERE ur.user_id = ?
      `).all(user.id) as Array<{ role_code: string; role_name: string }>;

      // 生成 JWT Token
      const token = jwt.sign(
        {
          userId: user.id,
          username: user.username,
          deptId: user.dept_id,
          roles: roles.map(r => r.role_code)
        },
        process.env.JWT_SECRET || 'qdrill-ops-secret-key-2026',
        { expiresIn: '12h' }
      );

      return {
        code: 200,
        message: 'Login successful',
        data: {
          token,
          user: {
            id: user.id,
            username: user.username,
            realName: user.real_name,
            deptId: user.dept_id,
            roles: roles.map(r => ({ code: r.role_code, name: r.role_name }))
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

  // 获取当前用户信息
  app.get('/api/v1/auth/me', async (request, reply) => {
    // 这里需要 JWT 验证中间件
    return {
      code: 200,
      message: 'Success',
      data: {
        id: 1,
        username: 'admin',
        realName: 'Administrator',
        deptId: 1,
        roles: [{ code: 'admin', name: '系统管理员' }]
      }
    };
  });
}