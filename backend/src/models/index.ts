// Database models and interfaces for drilling operations
export interface DrillingParameter {
  id: number;
  timestamp: Date;
  depth: number;           // 井深 (m)
  weight_on_bit: number;   // 钻压 (kN)
  rotary_speed: number;    // 转速 (rpm)
  torque: number;          // 扭矩 (kN·m)
  mud_flow_rate: number;   // 泥浆流量 (L/s)
  standpipe_pressure: number; // 立管压力 (MPa)
  hook_load: number;       // 大钩载荷 (kN)
  rate_of_penetration: number; // 机械钻速 (m/h)
}

export interface WellInfo {
  well_id: string;
  well_name: string;
  location: string;
  operator: string;
  start_date: Date;
  status: 'active' | 'completed' | 'suspended';
}

export interface AlertRule {
  id: number;
  parameter: keyof DrillingParameter;
  condition: 'gt' | 'lt' | 'range';
  threshold_min?: number;
  threshold_max?: number;
  severity: 'info' | 'warning' | 'critical';
  message: string;
}