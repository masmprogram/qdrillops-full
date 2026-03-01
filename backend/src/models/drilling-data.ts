/**
 * 钻井实时数据模型
 * 用于存储和处理钻井过程中的工程参数
 */
export interface DrillingData {
  // 基本信息
  id: string;
  wellId: string;           // 井号
  timestamp: Date;          // 时间戳
  
  // 钻压参数
  weightOnBit: number;      // 钻压 (kN)
  torque: number;           // 扭矩 (kN·m)
  rotarySpeed: number;      // 转速 (rpm)
  
  // 泵压参数
  pumpPressure: number;     // 泵压 (MPa)
  flowRate: number;         // 排量 (L/min)
  
  // 井深参数
  depth: number;            // 井深 (m)
  rateOfPenetration: number; // 机械钻速 (m/h)
  
  // 泥浆参数
  mudDensity: number;       // 泥浆密度 (g/cm³)
  mudViscosity: number;     // 泥浆粘度 (cP)
  
  // 安全参数
  hookLoad: number;         // 大钩载荷 (kN)
  standpipePressure: number; // 立管压力 (MPa)
  
  // 系统状态
  status: 'normal' | 'warning' | 'critical';
  alerts: string[];         // 警告信息
  recommendations: string[]; // 建议措施
}

/**
 * 井基本信息
 */
export interface WellInfo {
  wellId: string;
  wellName: string;
  location: {
    latitude: number;
    longitude: number;
  };
  targetDepth: number;
  currentDepth: number;
  formation: string;
  operator: string;
  startDate: Date;
}