import { DrillingData } from '../models/drilling-data';

/**
 * 钻井数据分析服务
 * 提供实时参数分析和建议
 */
export class AnalysisService {
  
  /**
   * 分析钻井数据并生成状态和建议
   */
  public analyzeData(data: DrillingData): DrillingData {
    const alerts: string[] = [];
    const recommendations: string[] = [];
    let status: 'normal' | 'warning' | 'critical' = 'normal';

    // 钻压分析
    if (data.weightOnBit > 200) {
      alerts.push('钻压过高');
      recommendations.push('建议降低钻压至安全范围');
      status = this.updateStatus(status, 'warning');
    }

    // 扭矩分析
    if (data.torque > 15) {
      alerts.push('扭矩异常');
      recommendations.push('检查钻具连接和泥浆性能');
      status = this.updateStatus(status, 'warning');
    }

    // 泵压分析
    if (data.pumpPressure > 25) {
      alerts.push('泵压过高');
      recommendations.push('检查泥浆密度和循环系统');
      status = this.updateStatus(status, 'critical');
    }

    // 机械钻速分析
    if (data.rateOfPenetration < 1) {
      alerts.push('机械钻速过低');
      recommendations.push('考虑调整钻压或转速参数');
      status = this.updateStatus(status, 'warning');
    }

    // 泥浆密度分析
    if (data.mudDensity < 1.0 || data.mudDensity > 2.5) {
      alerts.push('泥浆密度异常');
      recommendations.push('调整泥浆配方至合适密度范围');
      status = this.updateStatus(status, 'critical');
    }

    return {
      ...data,
      status,
      alerts,
      recommendations
    };
  }

  private updateStatus(current: 'normal' | 'warning' | 'critical', newStatus: 'normal' | 'warning' | 'critical'): 'normal' | 'warning' | 'critical' {
    const priority = { 'normal': 0, 'warning': 1, 'critical': 2 };
    return priority[newStatus] > priority[current] ? newStatus : current;
  }
}