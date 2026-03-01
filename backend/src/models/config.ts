/**
 * 业务字典模型
 */
export interface DictEntry {
  id: number;
  dictType: string;
  dictValue: string;
  parentId?: number;
}

/**
 * 审计日志模型
 */
export interface AuditLog {
  id: number;
  operatorId: number;
  actionType: string;
  targetData: string; // JSON string
  createdAt: Date;
}