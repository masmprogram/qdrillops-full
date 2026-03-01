// Mock drilling data for demonstration
const mockDrillingData = {
  currentWell: {
    wellId: 'WELL-001',
    wellName: 'Test Well Alpha',
    depth: 2500,
    targetDepth: 3000,
    formation: 'Sandstone'
  },
  realTimeData: [
    { timestamp: '2026-02-28T15:30:00Z', weightOnBit: 150, torque: 8.5, rotarySpeed: 120, pumpPressure: 18.5, flowRate: 2500, depth: 2500, rateOfPenetration: 12.5, mudDensity: 1.2, mudViscosity: 25, hookLoad: 850, standpipePressure: 18.5, status: 'normal' },
    { timestamp: '2026-02-28T15:29:00Z', weightOnBit: 148, torque: 8.3, rotarySpeed: 118, pumpPressure: 18.2, flowRate: 2480, depth: 2498, rateOfPenetration: 12.0, mudDensity: 1.2, mudViscosity: 25, hookLoad: 848, standpipePressure: 18.2, status: 'normal' },
    { timestamp: '2026-02-28T15:28:00Z', weightOnBit: 152, torque: 8.7, rotarySpeed: 122, pumpPressure: 18.8, flowRate: 2520, depth: 2496, rateOfPenetration: 13.0, mudDensity: 1.2, mudViscosity: 25, hookLoad: 852, standpipePressure: 18.8, status: 'normal' }
  ],
  alerts: [],
  recommendations: []
};

// Menu configuration
const menuConfig = {
  dashboard: {
    zh: '综合大屏',
    en: 'Dashboard'
  },
  drilling: {
    zh: '钻井工程',
    en: 'Drilling'
  },
  logging: {
    zh: '测录井',
    en: 'Logging'
  },
  wellControl: {
    zh: '井控安全',
    en: 'Well Control'
  }
};

// Submenu configuration
const submenuConfig = {
  drilling: {
    bha: { zh: '钻具组合(BHA)', en: 'BHA' },
    hydraulics: { zh: '水力学计算', en: 'Hydraulics' },
    parameters: { zh: '参数监控', en: 'Parameters' }
  },
  logging: {
    mudLogging: { zh: '泥浆录井', en: 'Mud Logging' },
    wireline: { zh: '电缆测井', en: 'Wireline' },
    LWD: { zh: '随钻测井', en: 'LWD' }
  },
  wellControl: {
    kickDetection: { zh: '溢流检测', en: 'Kick Detection' },
    barrier: { zh: '屏障管理', en: 'Barrier Management' },
    procedures: { zh: '应急程序', en: 'Procedures' }
  }
};