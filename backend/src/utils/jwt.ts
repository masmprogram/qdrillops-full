import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'qdrill-ops-secret-key-for-development';
const JWT_EXPIRES_IN = '12h';

/**
 * 生成JWT令牌
 */
export function generateToken(payload: any): string {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
}

/**
 * 验证JWT令牌
 */
export function verifyToken(token: string): any {
  try {
    return jwt.verify(token, JWT_SECRET);
  } catch (error) {
    return null;
  }
}

/**
 * 从请求头中提取Bearer Token
 */
export function extractToken(authorization: string | undefined): string | null {
  if (!authorization) return null;
  const parts = authorization.split(' ');
  if (parts.length === 2 && parts[0] === 'Bearer') {
    return parts[1];
  }
  return null;
}