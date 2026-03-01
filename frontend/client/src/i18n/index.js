import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

// 语言资源
const resources = {
  'zh-CN': {
    translation: {
      // 全局
      'login': '登录',
      'logout': '退出',
      'dashboard': '综合大屏',
      'drilling': '钻井工程',
      'logging': '测录井',
      'wellControl': '井控安全',
      'system': '系统管理',
      
      // 登录页面
      'username': '用户名',
      'password': '密码',
      'rememberMe': '记住我',
      'loginButton': '登录',
      
      // 仪表板
      'welcome': '欢迎使用QDrillOps智能钻井监控系统',
      'currentWell': '当前井号',
      'rop': '机械钻速',
      'wob': '钻压',
      'rpm': '转速',
      'spp': '立管压力',
      
      // 单位
      'metric': '公制',
      'imperial': '英制',
      'm/h': '米/小时',
      'ft/hr': '英尺/小时',
      'kN': '千牛',
      'klbf': '千磅力',
      'MPa': '兆帕',
      'psi': '磅/平方英寸'
    }
  },
  'en-US': {
    translation: {
      // 全局
      'login': 'Login',
      'logout': 'Logout',
      'dashboard': 'Dashboard',
      'drilling': 'Drilling',
      'logging': 'Logging',
      'wellControl': 'Well Control',
      'system': 'System',
      
      // 登录页面
      'username': 'Username',
      'password': 'Password',
      'rememberMe': 'Remember me',
      'loginButton': 'Login',
      
      // 仪表板
      'welcome': 'Welcome to QDrillOps Intelligent Drilling Monitoring System',
      'currentWell': 'Current Well',
      'rop': 'Rate of Penetration (ROP)',
      'wob': 'Weight on Bit (WOB)',
      'rpm': 'Rotations Per Minute (RPM)',
      'spp': 'Standpipe Pressure (SPP)',
      
      // 单位
      'metric': 'Metric',
      'imperial': 'Imperial',
      'm/h': 'm/h',
      'ft/hr': 'ft/hr',
      'kN': 'kN',
      'klbf': 'klbf',
      'MPa': 'MPa',
      'psi': 'psi'
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'zh-CN', // 默认语言
    fallbackLng: 'zh-CN',
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;