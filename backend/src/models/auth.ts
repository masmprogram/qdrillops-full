/**
 * 用户实体模型
 */
export interface User {
  id: number;
  username: string;
  password: string; // 存储哈希后的密码
  realName: string;
  deptId: number;
  isActive: boolean;
}

/**
 * 角色实体模型
 */
export interface Role {
  id: number;
  roleCode: string;
  roleName: string;
}

/**
 * 用户角色关联模型
 */
export interface UserRole {
  userId: number;
  roleId: number;
}

/**
 * 登录请求模型
 */
export interface LoginRequest {
  username: string;
  password: string;
}

/**
 * JWT Token Payload
 */
export interface JwtPayload {
  userId: number;
  username: string;
  deptId: number;
  roleCodes: string[];
  iat: number;
  exp: number;
}